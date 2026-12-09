import { useState, type FormEvent } from "react";
import { ArrowRight } from "lucide-react";
import { sendContactEmail } from "../../server/actions";
import { profile } from "../portfolio/data";

export default function ContactForm() {
  const [state, setState] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [error, setError] = useState("");
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (state === "sending") return;
    const values = new FormData(e.currentTarget);
    const data = {
      name: String(values.get("name") || ""),
      email: String(values.get("email") || ""),
      message: String(values.get("message") || ""),
      honeypot: String(values.get("website") || ""),
    };
    setState("sending");
    try {
      await sendContactEmail({ data });
      setState("success");
    } catch {
      setError("The message couldn’t be delivered. Please try again or use the email link below.");
      setState("error");
    }
  }
  if (state === "success")
    return (
      <div role="status">
        <h3>Thank you for reaching out.</h3>
        <p>Your message has been delivered to Chandan.</p>
        <button className="button" onClick={() => setState("idle")}>
          Write another message
        </button>
      </div>
    );
  return (
    <form onSubmit={submit} className="message-form">
      <h3>A note for Chandan.</h3>
      <div className="form-row">
        <label>
          Your name
          <input name="name" required maxLength={100} autoComplete="name" />
        </label>
        <label>
          Email address
          <input name="email" type="email" required maxLength={254} autoComplete="email" />
        </label>
      </div>
      <label>
        What’s on your mind?
        <textarea name="message" required minLength={10} maxLength={5000} rows={4} />
      </label>
      <div hidden>
        <label>
          Website
          <input name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      {state === "error" && (
        <p role="alert">
          {error} <a href={`mailto:${profile.email}`}>Email Chandan directly</a>.
        </p>
      )}
      <button className="button primary" disabled={state === "sending"}>
        {state === "sending" ? "Sending…" : "Send your message"}
        <ArrowRight size={18} />
      </button>
      <span className="form-note">Your details are used only to respond to your message.</span>
    </form>
  );
}
