import React, { useEffect, useRef } from "react";
import { IconCamera, IconMic, IconPlus, IconSend, IconSticker } from "./ChatIcons";
import "./chat.css";

export default function Composer({ value, onChange, onSend, disabled, placeholder = "" }) {
  const inputRef = useRef(null);
  const hasText = Boolean(String(value || "").trim());

  useEffect(() => {
    if (!disabled) inputRef.current?.focus();
  }, [disabled]);

  function send() {
    const v = String(value || "").trim();
    if (!v || disabled) return;
    onSend?.(v);
  }

  return (
    <div className="ComposerWrap">
      <button type="button" className="ComposerPlus" aria-label="Attach" disabled={disabled}>
        <IconPlus />
      </button>

      <div className={`ComposerInputWrap ${disabled ? "isDisabled" : ""}`}>
        <input
          ref={inputRef}
          value={value}
          onChange={(e) => onChange?.(e.target.value)}
          placeholder={placeholder}
          className="ComposerInput"
          onKeyDown={(e) => {
            if (e.key === "Enter") send();
          }}
          disabled={disabled}
          aria-label="Message"
          inputMode="text"
          autoComplete="off"
          autoCorrect="off"
          spellCheck={false}
        />
        <button type="button" className="ComposerSticker" aria-label="Stickers" disabled={disabled}>
          <IconSticker />
        </button>
        <button
          type="button"
          className="ComposerCameraInside"
          aria-label="Camera"
          disabled={disabled}
        >
          <IconCamera />
        </button>
      </div>

      {hasText && !disabled ? (
        <button
          type="button"
          className="ComposerSend"
          onClick={send}
          aria-label="Send message"
        >
          <IconSend />
        </button>
      ) : (
        <button
          type="button"
          className="ComposerAction ComposerMic"
          aria-label="Voice message"
          disabled={disabled}
        >
          <IconMic />
        </button>
      )}
    </div>
  );
}
