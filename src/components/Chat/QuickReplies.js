import React from "react";
import "./chat.css";

export default function QuickReplies({ items, onPick }) {
  return (
    <div className="QuickReplies" aria-label="Quick replies">
      <div className="QuickRepliesInner">
        {items.map((it) => (
          <button
            key={it.id}
            className="QuickBtn"
            onClick={() => onPick?.(it)}
            type="button"
          >
            {it.label}
          </button>
        ))}
      </div>
    </div>
  );
}

