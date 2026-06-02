import React from "react";
import godrejProfile from "../../assets/godrej-profile.png";
import "./profileAvatar.css";

export default function ProfileAvatar({ size = 40, alt = "Godrej & Boyce" }) {
  return (
    <img
      className="ProfileAvatar"
      src={godrejProfile}
      alt={alt}
      width={size}
      height={size}
      draggable={false}
    />
  );
}
