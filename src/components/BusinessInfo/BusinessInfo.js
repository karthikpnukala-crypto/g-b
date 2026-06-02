import React from "react";
import ProfileAvatar from "../Brand/ProfileAvatar";
import VerifiedBadge from "../Brand/VerifiedBadge";
import { IconBack } from "../Chat/ChatIcons";
import "../Chat/chat.css";
import "./businessInfo.css";

function Chevron() {
  return (
    <svg className="BiRowChevron" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M9 6l6 6-6 6" />
    </svg>
  );
}

function ShareIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M4 12v7a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-7M16 6l-4-4-4 4M12 2v14" />
    </svg>
  );
}

function SearchIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <circle cx="11" cy="11" r="7" />
      <path d="M20 20l-3-3" />
    </svg>
  );
}

function Row({ icon, title, sub, value, green, red, onClick, right }) {
  return (
    <button type="button" className={`BiRow ${green ? "BiRowGreen" : ""} ${red ? "BiRowRed" : ""}`} onClick={onClick}>
      {icon ? <span className="BiRowIcon">{icon}</span> : null}
      <span className="BiRowBody">
        <div className="BiRowTitle">{title}</div>
        {sub ? <div className="BiRowSub">{sub}</div> : null}
      </span>
      {value ? <span className="BiRowValue">{value}</span> : null}
      {right !== undefined ? right : <Chevron />}
    </button>
  );
}

export default function BusinessInfo({ businessName, onBack }) {
  return (
    <div className="BusinessInfo">
      <header className="BusinessInfoHeader">
        <button type="button" className="HeaderBackBtn" onClick={onBack} aria-label="Back to chat">
          <span className="HeaderBackGlass">
            <IconBack />
          </span>
        </button>
        <span className="BusinessInfoHeaderTitle">Business info</span>
      </header>

      <div className="BusinessInfoScroll">
        <div className="BusinessInfoHero">
          <div className="BusinessInfoHeroAvatar">
            <ProfileAvatar alt={businessName} />
          </div>
          <div className="BusinessInfoHeroName">
            {businessName}
            <VerifiedBadge dark />
          </div>
          <div className="BusinessInfoHeroPhone">+91 93216 65511</div>
        </div>

        <div className="BusinessInfoActions">
          <button type="button" className="BusinessInfoActionBtn">
            <ShareIcon />
            Share
          </button>
          <button type="button" className="BusinessInfoActionBtn">
            <SearchIcon />
            Search
          </button>
        </div>

        <div className="BiCard BiCardPad">
          <div className="BiCardTitle">Professional service</div>
          <p className="BiCardText">
            Since 1897, Godrej Enterprises Group (which includes Godrej & Boyce and its affiliates)
            has been a trusted name in engineering, furniture, security solutions, and consumer
            appliances across India.
          </p>
          <span className="BiSeeMore">See more</span>
        </div>

        <div className="BiCard BiCardPad">
          <p className="BiLink">
            Godrej & Boyce Mfg. Co. Ltd. Registered office address, Pirojshanagar, Vikhroli,
            Mumbai - 400079, India. Phone: 80674 36743
          </p>
          <div className="BiDivider" style={{ margin: "12px 0" }} />
          <a className="BiLink" href="https://www.godrejenterprises.com/" target="_blank" rel="noreferrer">
            https://www.godrejenterprises.com/
          </a>
        </div>

        <div className="BiCard">
          <Row
            title="@godrejappliance"
            sub="Instagram · 1,10,142 Followers"
            icon={
              <svg width="22" height="22" viewBox="0 0 24 24" fill="#e9edef">
                <rect x="3" y="3" width="18" height="18" rx="5" stroke="#e9edef" strokeWidth="2" fill="none" />
                <circle cx="12" cy="12" r="4" stroke="#e9edef" strokeWidth="2" fill="none" />
              </svg>
            }
          />
        </div>

        <div className="BiCard">
          <Row title="Add Godrej & Boyce to contacts" green />
        </div>

        <div className="BiCard">
          <Row
            title="Business Account"
            sub="This account uses WhatsApp Business — Joined in March 2024"
            icon={
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="9" />
                <path d="M12 8v4M12 16h.01" />
              </svg>
            }
          />
        </div>

        <div className="BiCard">
          <Row title="Media, links and docs" value="None" icon="🖼" />
          <div className="BiDivider" />
          <Row title="Starred" value="None" icon="⭐" />
        </div>

        <div className="BiCard">
          <Row title="Notifications" icon="🔔" />
          <div className="BiDivider" />
          <Row title="Chat theme" icon="🎨" />
          <div className="BiDivider" />
          <Row title="Save to Photos" value="Default" icon="⬇" />
        </div>

        <div className="BiCard">
          <Row
            title="Lock chat"
            sub="Lock and hide this chat on this device."
            icon="🔒"
            right={<span className="BiToggle" aria-hidden="true" />}
          />
          <div className="BiDivider" />
          <Row
            title="Security"
            sub="This business uses a secure service from Meta to manage this chat. Tap to learn more."
            icon="ℹ"
          />
        </div>

        <p className="BiSectionLabel">No groups in common</p>
        <div className="BiCard">
          <Row title="Add to group" icon="👥" />
        </div>

        <div className="BiCard">
          <div className="BiContactRow">
            <div className="BiContactMeta">
              <div className="BiCardTitle" style={{ marginBottom: 4 }}>
                {businessName}
              </div>
              <div className="BiRowSub">+91 93216 65511</div>
            </div>
            <div className="BiWaIcon" aria-hidden="true">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="#fff">
                <path d="M12 2C6.48 2 2 6.03 2 10.72c0 1.52.44 2.95 1.2 4.22L2 22l7.25-1.9c1.2.66 2.55 1.01 3.95 1.01 5.52 0 10-4.03 10-8.72S17.52 2 12 2z" />
              </svg>
            </div>
          </div>
          <div className="BiDivider" />
          <Row title="Contact details" icon="👤" />
          <div className="BiDivider" />
          <Row title="Business details" icon="ℹ" />
        </div>

        <div className="BiCard">
          <Row title="Share business" green />
          <div className="BiDivider" />
          <Row title="Add to Favourites" green />
          <div className="BiDivider" />
          <Row title="Add to list" green />
          <div className="BiDivider" />
          <Row title="Export chat" green />
          <div className="BiDivider" />
          <Row title="Clear chat" red />
        </div>

        <div className="BiCard">
          <Row title="Block business" red />
          <div className="BiDivider" />
          <Row title="Report business" red />
        </div>
      </div>
    </div>
  );
}
