import React from "react";
import "./chat.css";

export default function TypingIndicator({ text }) {
  return (
    <div className="TypingWrap" aria-live="polite" aria-label="Typing indicator">
      <div className="TypingPill">
        <span className="TypingText">{text}</span>
        <span className="Dots" aria-hidden="true">
          <span className="Dot" />
          <span className="Dot" />
          <span className="Dot" />
        </span>
      </div>
    </div>
  );
}

