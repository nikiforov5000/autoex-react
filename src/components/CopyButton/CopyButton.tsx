import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import "./CopyButton.scss";

interface CopyButtonProps {
  /** Text placed on the clipboard. */
  value: string;
}

const COPIED_MS = 2000;

const ClipboardIcon = () => (
  <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true">
    <rect x="5.5" y="3.5" width="8" height="10" rx="1.5" fill="none" stroke="currentColor" strokeWidth="1.3" />
    <path d="M10.5 3.5v-1a1 1 0 0 0-1-1h-6a1 1 0 0 0-1 1v8a1 1 0 0 0 1 1h1" fill="none" stroke="currentColor" strokeWidth="1.3" />
  </svg>
);

const CheckIcon = () => (
  <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true">
    <path d="M3 8.5l3.2 3.2L13 5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

/** Copies `value` to the clipboard and confirms with a check mark for a moment. */
const CopyButton = ({ value }: CopyButtonProps) => {
  const { t } = useTranslation();
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  useEffect(() => () => clearTimeout(timer.current), []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(value);
    } catch {
      return; // no clipboard access: the text next to the button stays selectable
    }
    setCopied(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setCopied(false), COPIED_MS);
  };

  return (
    <button
      type="button"
      className={`copy-button${copied ? " copied" : ""}`}
      onClick={copy}
      aria-label={`${t("contact-form.copy")}: ${value}`}
      title={t("contact-form.copy")}
    >
      {copied ? <CheckIcon /> : <ClipboardIcon />}
      <span role="status" className="copy-button-status">
        {copied ? t("contact-form.copied") : ""}
      </span>
    </button>
  );
};

export default CopyButton;
