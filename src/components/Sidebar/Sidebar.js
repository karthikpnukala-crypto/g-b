import React from "react";
import ProfileAvatar from "../Brand/ProfileAvatar";
import "./sidebar.css";

export default function Sidebar({ businessName, subtitle, verified, active }) {
  return (
    <aside className="Sidebar" aria-label="Chats">
      <div className="SidebarTop">
        <div className="SidebarAvatar" aria-hidden="true">
          <span className="SidebarAvatarInner">G</span>
        </div>
        <div className="SidebarTopActions" aria-hidden="true">
          <div className="SidebarIcon" />
          <div className="SidebarIcon" />
          <div className="SidebarIcon" />
        </div>
      </div>

      <div className="SidebarSearch">
        <div className="SidebarSearchInput" role="search">
          <span className="SidebarSearchIcon" aria-hidden="true" />
          <input placeholder="Search or start new chat" readOnly />
        </div>
      </div>

      <div className="ChatList">
        <div className={`ChatListItem ${active ? "isActive" : ""}`} role="button" tabIndex={0}>
          <div className="ChatListAvatar">
            <ProfileAvatar alt={`${businessName} profile`} />
          </div>
          <div className="ChatListMeta">
            <div className="ChatListTitleRow">
              <div className="ChatListTitle">
                {businessName}
                {verified ? <span className="VerifiedDot" title="Verified Business" /> : null}
              </div>
              <div className="ChatListTime">today</div>
            </div>
            <div className="ChatListSubtitle">{subtitle}</div>
          </div>
        </div>
      </div>
    </aside>
  );
}

