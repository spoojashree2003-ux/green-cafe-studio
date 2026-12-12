import { useState, type FormEvent } from "react";
import { Send, CheckCircle2 } from "lucide-react";
import type { ContactFormConfig } from "./types";

type Props = {
  config: ContactFormConfig;
  onSubmit: (data: {
    name: string;
    email: string;
    topic: string;
    message: string;
  }) => Promise<unknown>;
};

export default function ContactForm({ config, onSubmit }: Props) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [topic, setTopic] = useState(config.topics[0] ?? "");
  const [message, setMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [attemptedSubmit, setAttemptedSubmit] = useState(false);

  const [status, setStatus] = useState<
    "idle" | "sending" | "success" | "error"
  >("idle");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setAttemptedSubmit(true);

    if (!name.trim() || !email.trim() || !topic.trim() || !message.trim()) {
      setErrorMessage("Please fill in all required fields.");
      setStatus("error");
      return;
    }

    setErrorMessage("");
    setStatus("sending");

    try {
      await onSubmit({ name, email, topic, message });

      setStatus("success");
      setName("");
      setEmail("");
      setMessage("");
      setTopic(config.topics[0] ?? "");
      setAttemptedSubmit(false);
    } catch {
      setErrorMessage("Unable to send your message. Please try again.");
      setStatus("error");
    }
  }

  return (
    <div className="form-card">
      <span className="eyebrow">{config.eyebrow}</span>
      <h2>{config.title}</h2>
      <p className="form-description">{config.description}</p>

      {status === "success" ? (
        <div className="success-message" role="status">
          <CheckCircle2 size={24} />
          <div>
            <strong>Message received!</strong>
            <span>{config.successMessage}</span>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} noValidate>
          <div className="field-row">
            <label>
              Your name
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter your name"
                required
              />
            </label>

            {attemptedSubmit && !name.trim() && (
              <small className="error-message">Name is required.</small>
            )}

            <label>
              Email address
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                required
              />
            </label>

            {attemptedSubmit && !email.trim() && (
              <small className="error-message">Email is required.</small>
            )}
          </div>

          <label>
            What can we help you with?
            <select
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              required
            >
              {config.topics.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </label>

          {attemptedSubmit && !topic.trim() && (
            <small className="error-message">Please select a topic.</small>
          )}

          <label>
            Your message
            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Write your message here..."
              rows={4}
              required
            />
          </label>

          {attemptedSubmit && !message.trim() && (
            <small className="error-message">Message is required.</small>
          )}

          {errorMessage && (
            <p className="error-message" role="alert">
              {errorMessage}
            </p>
          )}

          <button
            className="submit-button"
            type="submit"
            disabled={status === "sending"}
          >
            {status === "sending" ? "Sending..." : config.submitLabel}{" "}
            <Send size={16} />
          </button>

          <p className="form-footnote">
            This is a demo form. Your details are not sent to a real business.
          </p>
        </form>
      )}

      {status === "success" && (
        <button className="text-button" onClick={() => setStatus("idle")}>
          Send another message
        </button>
      )}
    </div>
  );
}
