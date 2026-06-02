import React from "react";
import { formatClockTime } from "../../lib/chatUtils";
import "./chat.css";

function ReadTicks() {
  return (
    <svg
      className="BubbleTicksSvg"
      width="16"
      height="11"
      viewBox="0 0 16 11"
      aria-hidden="true"
    >
      <path
        fill="#53bdeb"
        d="M11.071.653a.459.459 0 0 0-.704.048L4.198 8.168 1.537 5.38a.458.458 0 0 0-.632.066.45.45 0 0 0 .066.632l3.072 3.226a.458.458 0 0 0 .664-.048l6.83-8.09a.45.45 0 0 0-.046-.647z"
      />
      <path
        fill="#53bdeb"
        d="M15.072.653a.459.459 0 0 0-.704.048L8.198 8.168 5.537 5.38a.458.458 0 0 0-.632.066.45.45 0 0 0 .066.632l3.072 3.226a.458.458 0 0 0 .664-.048l6.83-8.09a.45.45 0 0 0-.046-.647z"
      />
    </svg>
  );
}

function systemToText(message) {
  const ticket = message?.meta?.ticket;
  const badgeText = message?.meta?.badgeText || "Priority Escalation Created";
  if (ticket) {
    return `Priority Ticket Number:\n${ticket}\n\n${badgeText}`;
  }
  return badgeText;
}

export default function MessageBubble({ message, optionsAttached = false }) {
  const isCustomer = message.from === "customer";
  const time = formatClockTime(message.ts);

  if (message.kind === "system") {
    const text = systemToText(message);
    const botBubble = (
      <div className="Bubble BubbleBot">
        <div className="BubbleText">{text}</div>
        <div className="BubbleMeta">
          <span className="BubbleTime">{time}</span>
        </div>
      </div>
    );
    return <div className="Row RowLeft">{botBubble}</div>;
  }

  if (isCustomer) {
    return (
      <div className="Row RowRight">
        <div className="Bubble BubbleCustomer">
          <div className="BubbleBody">
            <span className="BubbleText">{message.text}</span>
            <span className="BubbleMeta">
              <span className="BubbleTime">{time}</span>
              <ReadTicks />
            </span>
          </div>
        </div>
      </div>
    );
  }

  const botBubble = (
    <div className={`Bubble BubbleBot ${optionsAttached ? "BubbleBot--withOptions" : ""}`}>
      <div className="BubbleText">{message.text}</div>
      <div className="BubbleMeta">
        <span className="BubbleTime">{time}</span>
      </div>
    </div>
  );

  if (optionsAttached) return botBubble;

  return <div className="Row RowLeft">{botBubble}</div>;
}
