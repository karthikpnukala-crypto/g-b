import React from "react";

export default function GbLogo() {
  return (
    <svg
      width="34"
      height="34"
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="Godrej & Boyce"
    >
      <defs>
        <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#128C7E" />
          <stop offset="1" stopColor="#0b6b62" />
        </linearGradient>
      </defs>
      <rect x="6" y="6" width="52" height="52" rx="16" fill="url(#g)" />
      <path
        d="M22 36.5c0 4.7 3.8 8.5 8.5 8.5H42v-6H30.5c-1.4 0-2.5-1.1-2.5-2.5V28c0-1.4 1.1-2.5 2.5-2.5H42v-6H30.5C25.8 19.5 22 23.3 22 28v8.5Z"
        fill="white"
        opacity="0.95"
      />
      <path
        d="M36 24h10v16H36c-2.2 0-4-1.8-4-4v-8c0-2.2 1.8-4 4-4Z"
        fill="white"
        opacity="0.9"
      />
    </svg>
  );
}

