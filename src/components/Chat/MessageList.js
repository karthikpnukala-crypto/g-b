import React, { useEffect, useMemo, useRef } from "react";
import MessageBubble from "./MessageBubble";
import AttachedOptions from "./AttachedOptions";
import "./chat.css";

const OPTIONS_ANCHOR_TEXT = "Please choose one of the following options:";

export default function MessageList({
  messages,
  typing,
  optionPanel,
  onQuickPick
}) {
  const endRef = useRef(null);

  const optionsAnchorIndex = useMemo(
    () => messages.findIndex((m) => m.text?.includes(OPTIONS_ANCHOR_TEXT)),
    [messages]
  );

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [messages, typing, optionPanel]);

  return (
    <div className="MessageArea" role="log" aria-label="Messages">
      <div className="MessageAreaInner">
        <div className="DayPill" aria-hidden="true">
          TODAY
        </div>
        {messages.map((m, index) => {
          const showOptions =
            optionPanel?.items?.length &&
            index === optionsAnchorIndex &&
            m.from === "bot";

          if (showOptions) {
            return (
              <div className="Row RowLeft" key={m.id}>
                <div className="BotMessageBlock">
                  <MessageBubble message={m} optionsAttached />
                  <AttachedOptions
                    items={optionPanel.items}
                    selectedId={optionPanel.selectedId}
                    locked={optionPanel.locked}
                    onPick={onQuickPick}
                  />
                </div>
              </div>
            );
          }

          return <MessageBubble key={m.id} message={m} />;
        })}
        <div ref={endRef} />
      </div>
    </div>
  );
}
