import React, { useState } from "react";
import { sharedStyles } from "../styles";
import { useIsMobile } from "../hooks";

const C = sharedStyles.colors;

// Bumping the suffix re-shows the banner to everyone who dismissed the old one,
// which is what we want if the message ever changes.
const DISMISS_KEY = "nm-banner-gsmc-2027";

// Storage throws outright in some privacy modes, so every access is guarded and
// failure just means the banner shows again next visit. That's the safe default:
// an extra impression beats a blank crash on load.
const readDismissed = () => {
  try {
    return window.localStorage.getItem(DISMISS_KEY) === "1";
  } catch {
    return false;
  }
};

// Thin promo strip above the nav. Sits in normal flow rather than fixed, so it
// scrolls away on the first swipe while the sticky header stays put: the
// sweepstakes gets one impression without permanently costing viewport height.
const SweepstakesBanner = () => {
  const isMobile = useIsMobile();
  const [dismissed, setDismissed] = useState(readDismissed);

  if (dismissed) return null;

  const dismiss = () => {
    setDismissed(true);
    try {
      window.localStorage.setItem(DISMISS_KEY, "1");
    } catch {
      // Dismissal just won't persist across reloads.
    }
  };

  const styles = {
    bar: {
      position: "relative",
      backgroundColor: C.navy,
      color: C.white,
      padding: isMobile ? "9px 44px 9px 16px" : "10px 48px",
      textAlign: "center",
      fontSize: isMobile ? "0.82rem" : "0.88rem",
      lineHeight: 1.4,
    },
    cta: {
      color: C.accentSoft,
      fontWeight: 600,
      whiteSpace: "nowrap",
      textDecoration: "underline",
      textUnderlineOffset: "3px",
    },
    close: {
      position: "absolute",
      top: "50%",
      right: isMobile ? "10px" : "16px",
      transform: "translateY(-50%)",
      width: "26px",
      height: "26px",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      borderRadius: "50%",
      background: "none",
      border: "none",
      color: "rgba(255,255,255,0.6)",
      fontSize: "1.1rem",
      lineHeight: 1,
      cursor: "pointer",
      transition: "color 0.18s ease, background-color 0.18s ease",
    },
  };

  return (
    <div style={styles.bar}>
      <style>{`
        .nm-banner-close:hover {
          color: #fff !important;
          background-color: rgba(255,255,255,0.12) !important;
        }
      `}</style>
      {isMobile ? (
        <strong style={{ fontWeight: 600 }}>Win an iPhone Duo at GSMC. </strong>
      ) : (
        <>
          <strong style={{ fontWeight: 600 }}>Attending GSMC 2027?</strong>{" "}
          Enter our sweepstakes to win an iPhone Duo.{" "}
        </>
      )}
      {/* Plain link, not a router Link: the full page load keeps the sweepstakes
          page's global Bootstrap CSS from leaking back into the site. */}
      <a href="/gsmc" style={styles.cta}>
        Enter now
        <span aria-hidden="true" style={{ marginLeft: "5px" }}>
          →
        </span>
      </a>
      <button
        type="button"
        className="nm-banner-close"
        style={styles.close}
        onClick={dismiss}
        aria-label="Dismiss sweepstakes banner"
      >
        ×
      </button>
    </div>
  );
};

export default SweepstakesBanner;
