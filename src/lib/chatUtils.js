export const BOT_NAME = "Godrej & Boyce";
export const BOT_SUBTITLE = "Business account";

/** Valid 8-digit service request for this demo flow */
export const SERVICE_REQUEST_NUMBER = "79409616";
/** Shown only in help/error copy — not accepted as a valid SR */
export const SERVICE_REQUEST_EXAMPLE = "12345678";

/** Delay before each bot bubble + pause after sending */
export const BOT_TYPING_DELAY_MS = 1100;
export const BOT_PAUSE_AFTER_MS = 400;

export function isGreetingMessage(text) {
  const t = String(text || "")
    .trim()
    .toLowerCase()
    .replace(/[!?.,]+$/g, "");
  return /^(hi|hello|hey|hola)([!.]?| there)?$/.test(t) || /^h+i+$/.test(t);
}

export const FLOW = {
  serviceRequestNumber: SERVICE_REQUEST_NUMBER,
  furnitureStoreUrl: "https://www.godrejenterprises.com/furniture",
  botGroups: {
    welcome: [
      {
        key: "w1",
        delayMs: BOT_TYPING_DELAY_MS,
        text: "👋 Hello and welcome to Godrej & Boyce Customer Support."
      },
      {
        key: "w2",
        delayMs: BOT_TYPING_DELAY_MS,
        text: "We are here to assist you with your service request."
      },
      {
        key: "w3",
        delayMs: BOT_TYPING_DELAY_MS,
        text: "To continue, please enter your Service Request Number."
      }
    ],
    prompt_hi: [
      {
        key: "ph1",
        delayMs: BOT_TYPING_DELAY_MS,
        text: "Please type Hi to begin."
      }
    ],
    sr_invalid: [
      {
        key: "e1",
        delayMs: BOT_TYPING_DELAY_MS,
        text: `We could not locate that Service Request Number.\n\nPlease enter the correct 8-digit Service Request Number (example: ${SERVICE_REQUEST_EXAMPLE}).`
      }
    ],
    sr_details: [
      {
        key: "d1",
        delayMs: BOT_TYPING_DELAY_MS,
        text: `Thank you. We have successfully located your service request.\n\nService Request Number: ${SERVICE_REQUEST_NUMBER}\n\nIssue Reported:\nMissing Locker Key\n\nRequested Service:\nDuplicate Key Creation using Main Door Key Number\n\nCurrent Status:\nReview Completed`
      }
    ],
    sr_apology: [
      {
        key: "a1",
        delayMs: BOT_TYPING_DELAY_MS,
        text:
          "After carefully reviewing your request and checking our historical product records, we regret to inform you that we were unable to retrieve the information required to manufacture a duplicate key."
      },
      {
        key: "a2",
        delayMs: BOT_TYPING_DELAY_MS,
        text:
          "Reason:\n\nThe bureau model associated with your service request belongs to an older product series. Unfortunately, the key records for this model are no longer available in our database."
      },
      {
        key: "a3",
        delayMs: BOT_TYPING_DELAY_MS,
        text: "We sincerely apologize for the inconvenience caused."
      },
      {
        key: "a4",
        delayMs: BOT_TYPING_DELAY_MS,
        text: "Please choose one of the following options:"
      }
    ],
    bureau_interest: [
      {
        key: "b1",
        delayMs: BOT_TYPING_DELAY_MS,
        text: "Thank you for your interest in our products."
      },
      {
        key: "b2",
        delayMs: BOT_TYPING_DELAY_MS,
        text:
          "You may explore our latest collection of Godrej & Boyce furniture and storage solutions by visiting the link below."
      }
    ],
    ask_more_help: [
      {
        key: "h1",
        delayMs: BOT_TYPING_DELAY_MS,
        text: "Do you require any further assistance regarding your service request?"
      }
    ],
    locker_intro: [
      {
        key: "l1",
        delayMs: BOT_TYPING_DELAY_MS,
        text: "Thank you for selecting the replacement locker option."
      },
      {
        key: "l2",
        delayMs: BOT_TYPING_DELAY_MS,
        text:
          "After reviewing your service history, we found that a replacement locker set had previously been recommended by our service technician.\n\nHowever, the replacement request could not be processed because the required payment was not completed."
      }
    ],
    locker_delay: [
      {
        key: "l3",
        delayMs: BOT_TYPING_DELAY_MS,
        text:
          "We also noticed that your complaint has been pending for 22 days.\n\nWe sincerely apologize for the delay and understand the inconvenience this may have caused."
      },
      {
        key: "l4",
        delayMs: BOT_TYPING_DELAY_MS,
        text:
          "As a special case, we are escalating your request to a priority support team for immediate attention."
      }
    ],
    ask_email: [
      {
        key: "em1",
        delayMs: BOT_TYPING_DELAY_MS,
        text: "To continue, please provide your email address."
      }
    ],
    email_invalid: [
      {
        key: "emi1",
        delayMs: BOT_TYPING_DELAY_MS,
        text:
          "That doesn’t look like a valid email address.\n\nPlease enter a valid email (example: name@example.com)."
      }
    ],
    email_thanks: [
      {
        key: "emt1",
        delayMs: BOT_TYPING_DELAY_MS,
        text:
          "Thank you for providing your email address.\n\nA detailed quotation, payment instructions, and replacement locker order information will be sent to your registered email address shortly."
      }
    ],
    priority_bullets: [
      {
        key: "p1",
        delayMs: BOT_TYPING_DELAY_MS,
        text:
          "Additionally, we are taking the following actions:\n\n✅ Creating a Priority Service Ticket\n\n✅ Assigning a Senior Technician\n\n✅ Monitoring the request until completion\n\n✅ Providing regular status updates"
      }
    ],
    final_apology: [
      {
        key: "f1",
        delayMs: BOT_TYPING_DELAY_MS,
        text:
          "We sincerely regret the inconvenience caused and appreciate your patience and cooperation.\n\nThank you for choosing Godrej & Boyce."
      }
    ],
    ticket_info: [
      {
        key: "t1",
        delayMs: BOT_TYPING_DELAY_MS,
        text: `Priority Ticket Number:\nGB-${SERVICE_REQUEST_NUMBER}-P`
      },
      {
        key: "t2",
        delayMs: BOT_TYPING_DELAY_MS,
        text: "Status:\nPriority Escalation Created"
      },
      {
        key: "t3",
        delayMs: BOT_TYPING_DELAY_MS,
        text: "Our support team will contact you shortly."
      }
    ]
  }
};

export function sleep(ms) {
  return new Promise((r) => setTimeout(r, ms));
}

export function formatClockTime(ts) {
  try {
    const d = new Date(ts);
    const hh = String(d.getHours()).padStart(2, "0");
    const mm = String(d.getMinutes()).padStart(2, "0");
    return `${hh}:${mm}`;
  } catch {
    return "";
  }
}

export function isValidEmail(value) {
  const v = String(value || "").trim();
  if (!v) return false;
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);
}

export function makePriorityTicket(srNumber) {
  const digits = String(srNumber || "").replace(/\D/g, "") || "00000000";
  return `GB-${digits}-P`;
}

export function playSendSound() {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();

    const gain = ctx.createGain();
    gain.gain.value = 0.06;
    gain.connect(ctx.destination);

    const o1 = ctx.createOscillator();
    o1.type = "sine";
    o1.frequency.value = 880;
    o1.connect(gain);

    const o2 = ctx.createOscillator();
    o2.type = "sine";
    o2.frequency.value = 1320;
    o2.connect(gain);

    const t0 = ctx.currentTime;
    o1.start(t0);
    o2.start(t0 + 0.02);
    o1.stop(t0 + 0.06);
    o2.stop(t0 + 0.09);

    setTimeout(() => {
      try {
        ctx.close();
      } catch {
        // ignore
      }
    }, 180);
  } catch {
    // ignore
  }
}
