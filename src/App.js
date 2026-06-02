import React, { useEffect, useMemo, useState } from "react";
import Sidebar from "./components/Sidebar/Sidebar";
import ChatHeader from "./components/Chat/ChatHeader";
import MessageList from "./components/Chat/MessageList";
import Composer from "./components/Chat/Composer";
import BusinessInfo from "./components/BusinessInfo/BusinessInfo";
import {
  BOT_NAME,
  BOT_SUBTITLE,
  BOT_PAUSE_AFTER_MS,
  FLOW,
  isGreetingMessage,
  isValidEmail,
  playSendSound,
  sleep
} from "./lib/chatUtils";
import "./styles/app.css";

const CHAT_ID = "gb-support";

const MAIN_OPTIONS = [
  { id: "new-bureau", label: "Purchase New Bureau" },
  { id: "locker-set", label: "Purchase New Locker Set" }
];

function nowTs() {
  return Date.now();
}

function mkMessage({ id, from, text, ts, kind = "text", meta }) {
  return {
    id,
    from,
    text,
    ts,
    kind,
    meta: meta || {}
  };
}

function loadHistory() {
  try {
    const raw = localStorage.getItem(`gb_chat_history:${CHAT_ID}`);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return null;
    return parsed;
  } catch {
    return null;
  }
}

function saveHistory(messages) {
  try {
    localStorage.setItem(`gb_chat_history:${CHAT_ID}`, JSON.stringify(messages));
  } catch {
    // ignore
  }
}

function inferRestoredStep(messages) {
  const hasTicket = messages.some(
    (m) => m.text && m.text.includes("Priority Ticket Number:")
  );
  if (hasTicket) return "done";

  const hasAskEmail = messages.some(
    (m) => m.text && m.text.includes("please provide your email address")
  );
  if (hasAskEmail) return "await_email";

  const hasFurniture = messages.some(
    (m) => m.text && m.text.includes("visiting the link below")
  );
  if (hasFurniture) return "show_furniture_cta";

  const hasMoreHelp = messages.some((m) =>
    m.text?.includes("further assistance regarding your service request")
  );
  if (hasMoreHelp) return "ask_more_help";

  const hasOptions = messages.some((m) =>
    m.text?.includes("Please choose one of the following options")
  );
  if (hasOptions) return "offer_options";

  const hasWelcome = messages.some((m) =>
    m.text?.includes("enter your Service Request Number")
  );
  if (hasWelcome) return "await_sr";

  return "await_hi";
}

export default function App() {
  const [messages, setMessages] = useState(() => loadHistory() || []);
  const [typing, setTyping] = useState(false);
  const [inputValue, setInputValue] = useState("");
  const [showBusinessInfo, setShowBusinessInfo] = useState(false);
  const [flowState, setFlowState] = useState(() => ({
    step: messages.length ? "restored" : "await_hi",
    srNumber: null,
    email: null,
    optionsPinned: false,
    selectedOption: null
  }));

  const optionPanel = useMemo(() => {
    if (typing || !flowState.optionsPinned) return null;
    if (["await_hi", "await_sr", "done"].includes(flowState.step)) return null;

    const items = [...MAIN_OPTIONS];
    if (flowState.step === "show_furniture_cta") {
      items.push({
        id: "visit-store",
        label: "Visit Furniture Store",
        href: FLOW.furnitureStoreUrl
      });
    }

    return {
      items,
      selectedId: flowState.selectedOption,
      locked: Boolean(flowState.selectedOption)
    };
  }, [flowState.optionsPinned, flowState.selectedOption, flowState.step, typing]);

  useEffect(() => {
    saveHistory(messages);
  }, [messages]);

  useEffect(() => {
    if (flowState.step === "restored") {
      const step = inferRestoredStep(messages);
      const hasOptions = messages.some((m) =>
        m.text?.includes("Please choose one of the following options")
      );
      const selectedOption = messages.some((m) =>
        m.text?.includes("replacement locker option")
      )
        ? "locker-set"
        : messages.some((m) => m.text?.includes("interest in our products"))
          ? "new-bureau"
          : null;

      setFlowState((s) => ({
        ...s,
        step,
        optionsPinned: hasOptions,
        selectedOption
      }));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function sendBotGroup(groupKey) {
    const group = FLOW.botGroups[groupKey];
    if (!group) return;

    for (const item of group) {
      setTyping(true);
      await sleep(item.delayMs);
      setMessages((prev) => [
        ...prev,
        mkMessage({
          id: `${groupKey}:${item.key}:${nowTs()}`,
          from: "bot",
          text: item.text,
          ts: nowTs()
        })
      ]);
      setTyping(false);
      await sleep(BOT_PAUSE_AFTER_MS);
    }
  }

  async function handleCustomerSend(text) {
    const trimmed = String(text || "").trim();
    if (!trimmed) return;

    playSendSound();

    setMessages((prev) => [
      ...prev,
      mkMessage({
        id: `customer:${nowTs()}`,
        from: "customer",
        text: trimmed,
        ts: nowTs()
      })
    ]);

    setInputValue("");

    if (flowState.step === "await_hi") {
      if (!isGreetingMessage(trimmed)) {
        await sendBotGroup("prompt_hi");
        return;
      }
      await sendBotGroup("welcome");
      setFlowState((s) => ({ ...s, step: "await_sr" }));
      return;
    }

    if (flowState.step === "await_sr") {
      const onlyDigits = trimmed.replace(/\D/g, "");
      if (onlyDigits !== FLOW.serviceRequestNumber) {
        await sendBotGroup("sr_invalid");
        setFlowState((s) => ({ ...s, step: "await_sr" }));
        return;
      }

      setFlowState((s) => ({ ...s, srNumber: onlyDigits, step: "sr_ok" }));
      await sendBotGroup("sr_details");
      await sendBotGroup("sr_apology");
      setFlowState((s) => ({
        ...s,
        step: "offer_options",
        optionsPinned: true,
        selectedOption: null
      }));
      return;
    }

    if (flowState.step === "await_email") {
      if (!isValidEmail(trimmed)) {
        await sendBotGroup("email_invalid");
        setFlowState((s) => ({ ...s, step: "await_email" }));
        return;
      }

      setFlowState((s) => ({ ...s, email: trimmed, step: "email_ok" }));
      await sendBotGroup("email_thanks");
      await sendBotGroup("priority_bullets");
      await sendBotGroup("final_apology");
      await sendBotGroup("ticket_info");
      setFlowState((s) => ({ ...s, step: "done" }));
      return;
    }
  }

  async function handleQuickReply(reply) {
    if (!reply) return;

    if (reply.href) {
      window.open(reply.href, "_blank", "noopener,noreferrer");
      if (reply.id === "visit-store") await afterStoreNudge();
      return;
    }

    if (flowState.selectedOption && reply.id !== "visit-store") return;

    if (reply.id === "new-bureau") {
      setFlowState((s) => ({
        ...s,
        selectedOption: "new-bureau",
        step: "show_furniture_cta"
      }));
      await sendBotGroup("bureau_interest");
      return;
    }

    if (reply.id === "locker-set") {
      setFlowState((s) => ({
        ...s,
        selectedOption: "locker-set",
        step: "await_email"
      }));
      await sendBotGroup("locker_intro");
      await sendBotGroup("locker_delay");
      await sendBotGroup("ask_email");
      return;
    }
  }

  async function afterStoreNudge() {
    await sleep(3000);
    await sendBotGroup("ask_more_help");
    setFlowState((s) => ({
      ...s,
      step: "ask_more_help",
      selectedOption: null
    }));
  }

  const headerStatus = useMemo(() => {
    if (typing) return "typing…";
    return BOT_SUBTITLE;
  }, [typing]);

  const canType =
    flowState.step === "await_hi" ||
    flowState.step === "await_sr" ||
    flowState.step === "await_email" ||
    flowState.step === "restored";

  return (
    <div className="App">
      <div className="Shell">
        <Sidebar
          businessName={BOT_NAME}
          subtitle="Customer Support"
          verified
          active
        />

        <main className="ChatPane" aria-label="Chat">
          <div className="ChatPaneBg" aria-hidden="true" />

          {showBusinessInfo ? (
            <BusinessInfo
              businessName={BOT_NAME}
              onBack={() => setShowBusinessInfo(false)}
            />
          ) : (
            <>
              <ChatHeader
                businessName={BOT_NAME}
                statusText={headerStatus}
                verified
                onOpenInfo={() => setShowBusinessInfo(true)}
              />

              <MessageList
                messages={messages}
                typing={typing}
                optionPanel={optionPanel}
                onQuickPick={handleQuickReply}
              />

              <Composer
                value={inputValue}
                onChange={setInputValue}
                onSend={handleCustomerSend}
                disabled={!canType || typing}
              />
            </>
          )}
        </main>
      </div>
    </div>
  );
}
