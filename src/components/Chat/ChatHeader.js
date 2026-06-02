import React from "react";
import ProfileAvatar from "../Brand/ProfileAvatar";
import VerifiedBadge from "../Brand/VerifiedBadge";
import { IconBack } from "./ChatIcons";
import "./chat.css";

export default function ChatHeader({ businessName, statusText, verified, onOpenInfo }) {
  return (
    <header className="ChatHeader">
      <div className="ChatHeaderMain">
        <button type="button" className="HeaderBackBtn" aria-label="Back">
          <span className="HeaderBackGlass">
            <IconBack />
          </span>
        </button>

        <button
          type="button"
          className="ChatHeaderTap"
          onClick={onOpenInfo}
          aria-label="Open business info"
        >
          <div className="ChatHeaderAvatar">
            <ProfileAvatar alt={`${businessName} profile`} />
          </div>

          <div className="ChatHeaderTitle">
            <div className="ChatHeaderNameRow">
              <div className="ChatHeaderName">{businessName}</div>
              {verified ? <VerifiedBadge dark /> : null}
            </div>
            <div className="ChatHeaderStatus">{statusText}</div>
          </div>
        </button>
      </div>
    </header>
  );
}
