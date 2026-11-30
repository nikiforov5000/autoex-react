import { useEffect, useRef, useState, type ChangeEvent, type FormEvent } from "react";
import { useTranslation } from "react-i18next";

import "./ContactForm.scss";
import SendFormStatus from "../SendFormStatus/SendFormStatus";
import CopyButton from "../CopyButton/CopyButton";

interface FormValues {
  name: string;
  email: string;
  phone: string;
  message: string;
}

type FieldName = keyof FormValues;

/** Keys under contact-form.send-status in the translation file. */
type StatusKey = "sending" | "success" | "invalid" | "error" | "fail";

const EMPTY_FORM: FormValues = { name: "", email: "", phone: "", message: "" };
const SUCCESS_MESSAGE_MS = 5000;

const isFieldName = (name: string): name is FieldName => name in EMPTY_FORM;

const ContactForm = () => {
  const [form, setForm] = useState<FormValues>(EMPTY_FORM);
  const [website, setWebsite] = useState(""); // honeypot, must stay empty
  const [statusKey, setStatusKey] = useState<StatusKey | null>(null);
  const [sending, setSending] = useState(false);
  const clearTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  const { t } = useTranslation();

  useEffect(() => () => clearTimeout(clearTimer.current), []);

  const handleInputChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    if (isFieldName(name)) {
      setForm((prev) => ({ ...prev, [name]: value }));
    }
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (sending) return;

    clearTimeout(clearTimer.current);
    setSending(true);
    setStatusKey("sending");

    try {
      const response = await fetch("/api/sendmail.php", {
        method: "POST",
        body: new URLSearchParams({ ...form, website }),
      });
      const result = (await response.text()).trim();

      if (response.ok && result === "success") {
        setForm(EMPTY_FORM);
        setStatusKey("success");
        clearTimer.current = setTimeout(() => setStatusKey(null), SUCCESS_MESSAGE_MS);
      } else if (response.status === 422) {
        setStatusKey("invalid");
      } else {
        setStatusKey("error");
      }
    } catch {
      setStatusKey("fail");
    } finally {
      setSending(false);
    }
  };

  const status = statusKey ? t(`contact-form.send-status.${statusKey}`) : " ";
  const email = t("contact.email");
  const phone = t("contact.phoneNumber");

  return (
    <div className="contact-form">
      <div className="wrapper">
        <form className="form-contact" onSubmit={handleSubmit}>
          <input
            type="text"
            name="name"
            id="name"
            autoComplete="name"
            placeholder={t("contact-form.placeholder.name")}
            value={form.name}
            onChange={handleInputChange}
            maxLength={100}
            required
          />
          <input
            type="email"
            name="email"
            id="email"
            autoComplete="email"
            placeholder={t("contact-form.placeholder.email")}
            value={form.email}
            onChange={handleInputChange}
            maxLength={254}
            required
          />
          <input
            type="tel"
            name="phone"
            id="phone"
            autoComplete="tel"
            placeholder={t("contact-form.placeholder.phone")}
            value={form.phone}
            onChange={handleInputChange}
            maxLength={30}
            required
          />
          <textarea
            className="text"
            name="message"
            id="message"
            placeholder={t("contact-form.placeholder.message")}
            value={form.message}
            onChange={handleInputChange}
            minLength={5}
            maxLength={1000}
            required
          />
          {/* Honeypot: hidden from people, filled in by bots. */}
          <input
            type="text"
            name="website"
            id="website"
            className="hp-field"
            tabIndex={-1}
            autoComplete="off"
            aria-hidden="true"
            value={website}
            onChange={(e) => setWebsite(e.target.value)}
          />
          <button type="submit" className="button" disabled={sending}>
            {t("contact-form.send-button")}
          </button>
          <SendFormStatus status={status} />
        </form>
        <div className="contact-direct">
          <p>{t("contact-form.direct")}</p>
          <p className="contact-direct-row">
            <CopyButton value={email} />
            <a href={`mailto:${email}`}>{email}</a>
          </p>
          <p className="contact-direct-row">
            <CopyButton value={phone} />
            <a href={`tel:${phone.replace(/\s+/g, "")}`}>{phone}</a>
          </p>
        </div>
      </div>
    </div>
  );
};

export default ContactForm;
