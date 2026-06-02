import React from "react";
import "./chat.css";

function OptionIcon({ variant }) {
  const stroke =
    variant === "selected" ? "#c5cdd3" : variant === "dim" ? "#25d366" : "#25d366";

  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true" className="OptionIconSvg">
      <path
        d="M9 14L4 9l5-5M4 9h10a7 7 0 0 1 7 7v1"
        stroke={stroke}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function AttachedOptions({ items, selectedId, locked, onPick }) {
  if (!items?.length) return null;

  return (
    <div className="AttachedOptions" aria-label="Message options">
      {items.map((it, idx) => {
        const isSelected = selectedId === it.id;
        const isDimmed = locked && selectedId && !isSelected;
        const isVisit = it.id === "visit-store";

        let iconVariant = "default";
        if (isSelected) iconVariant = "selected";
        else if (isDimmed) iconVariant = "dim";

        return (
          <React.Fragment key={it.id}>
            {idx > 0 ? <div className="AttachedOptionsDivider" /> : null}
            <button
              type="button"
              className={[
                "AttachedOptionsRow",
                isSelected ? "AttachedOptionsRow--selected" : "",
                isDimmed ? "AttachedOptionsRow--dim" : "",
                isVisit ? "AttachedOptionsRow--link" : ""
              ]
                .filter(Boolean)
                .join(" ")}
              onClick={() => onPick?.(it)}
              disabled={locked && !it.href && !isSelected}
            >
              {!isVisit ? <OptionIcon variant={iconVariant} /> : <OptionIcon variant="default" />}
              <span>{it.label}</span>
            </button>
          </React.Fragment>
        );
      })}
    </div>
  );
}
