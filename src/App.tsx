import { useState } from "react";
import {
  Clock3,
  MapPin,
  Phone,
  Coffee,
  Sparkles,
  Leaf,
  ArrowUpRight,
} from "lucide-react";
import ContactForm from "./ContactForm";
import { mockSubmit } from "./mockApi";
import type { ContactFormConfig } from "./types";

const cafeConfig: ContactFormConfig = {
  brandName: "THE GREEN CAFE",
  eyebrow: "A little hello goes a long way",
  title: "Let's talk over coffee.",
  description:
    "Questions, feedback, or planning a visit? Leave us a note and our cafe team will be happy to help.",
  submitLabel: "Send message",
  successMessage:
    "Thanks for reaching out! Your cafe message has been received.",
  topics: [
    "General enquiry",
    "Table reservation",
    "Events & celebrations",
    "Feedback",
    "Something else",
  ],
};

const studioConfig: ContactFormConfig = {
  brandName: "STAR STUDIO",
  eyebrow: "Good ideas start with a hello",
  title: "Let's make something great.",
  description:
    "Tell our creative team about your project, timeline, or collaboration idea.",
  submitLabel: "Send project enquiry",
  successMessage: "Thank you! Your studio enquiry has been received.",
  topics: [
    "Website development",
    "Logo design",
    "Brand identity",
    "Poster & banner design",
    "Graphic design",
    "Other project",
  ],
};

export default function App() {
  const [isStudio, setIsStudio] = useState(false);
  const config = isStudio ? studioConfig : cafeConfig;

  return (
    <main className={`page-shell ${isStudio ? "studio-theme" : "cafe-theme"}`}>
      <nav className="topbar">
        <a
          className="brand"
          href="#top"
          aria-label={`${config.brandName} home`}
        >
          <span className="brand-mark">
            {isStudio ? <Sparkles size={22} /> : <Coffee size={22} />}
          </span>
          <span>
            {config.brandName}
            <small>
              {isStudio
                ? "DESIGN · CREATE · INNOVATION"
                : "COFFEE · GREENERY · GOOD TIMES"}
            </small>
          </span>
        </a>
        <div className="nav-right">
          <a className="nav-link" href="#contact">
            Contact <ArrowUpRight size={15} />
          </a>
          <button className="nav-switch" onClick={() => setIsStudio((v) => !v)}>
            {isStudio ? "View cafe" : "View studio"}
          </button>
        </div>
      </nav>

      <section className="hero" id="top">
        <div className="hero-copy">
          <span className="hero-kicker">
            {isStudio ? <Sparkles size={15} /> : <Leaf size={15} />}
            {isStudio ? "IDEAS · DESIGN · INNOVATION" : "GOOD THINGS GROW HERE"}
          </span>
          <h1>
            {isStudio ? (
              <>
                Ideas deserve
                <br />
                <em>beautiful beginnings.</em>
              </>
            ) : (
              <>
                Slow mornings.
                <br />
                <em>Better coffee.</em>
              </>
            )}
          </h1>
          <p>
            {isStudio
              ? "From first sketches to finished websites, we help bring thoughtful creative ideas to life."
              : "Find your little pause in the day. Fresh coffee, leafy corners, and a warm welcome are waiting."}
          </p>
          <a className="hero-cta" href="#contact">
            {isStudio ? "Tell us about your project" : "Say hello to our team"}{" "}
            <ArrowUpRight size={16} />
          </a>
          <div className="hero-note">
            <span className="note-dot" />
            {isStudio
              ? "A creative space for big ideas."
              : "A warm space for good conversations."}
          </div>
        </div>
        <div className={`hero-art ${isStudio ? "studio-art" : "cafe-art"}`}>
          {isStudio ? (
            <img
              src="https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1400&q=85"
              alt="Bright creative studio workspace"
            />
          ) : (
            <img
              src="https://images.unsplash.com/photo-1445116572660-236099ec97a0?auto=format&fit=crop&w=1400&q=85"
              alt="Warm cafe interior"
            />
          )}
          <div className="image-caption">
            {isStudio ? "MAKE ROOM FOR IDEAS" : "A LITTLE GREEN ESCAPE"}
          </div>
        </div>
      </section>

      <section className="contact-layout" id="contact">
        <aside className="contact-info">
          <span className="eyebrow light">
            {isStudio ? "LET'S COLLABORATE" : "COME ON IN"}
          </span>
          <h2>
            {isStudio ? (
              <>
                Let's create
                <br />
                together<span>.</span>
              </>
            ) : (
              <>
                We're all
                <br />
                ears<span>.</span>
              </>
            )}
          </h2>
          <p>
            {isStudio
              ? "Have a project in mind? Share a few details and let's explore what we can build together."
              : "Whether it's a quick question, a table booking, or a celebration, we'd love to hear from you."}
          </p>
          <div className="info-list">
            <div className="info-item">
              <span className="info-icon">
                <MapPin size={18} />
              </span>
              <div>
                <b>Find us</b>
                <span>
                  {isStudio
                    ? "Creative workspace · Chennai, India"
                    : "12 Garden Lane · Chennai, India"}
                </span>
              </div>
            </div>
            <div className="info-item">
              <span className="info-icon">
                <Phone size={18} />
              </span>
              <div>
                <b>Call us</b>
                <span>+91 98765 43210</span>
              </div>
            </div>
            <div className="info-item">
              <span className="info-icon">
                <Clock3 size={18} />
              </span>
              <div>
                <b>{isStudio ? "Working hours" : "Opening hours"}</b>
                <span>
                  {isStudio
                    ? "Mon – Sat · 10 AM – 6 PM"
                    : "Mon – Sun · 9 AM – 9 PM"}
                </span>
              </div>
            </div>
          </div>
          <div className="social-note">
            <span>FOLLOW ALONG</span>
            <span>Instagram&nbsp; ↗ &nbsp; Pinterest&nbsp; ↗</span>
          </div>
        </aside>
        <div className="form-wrap">
          <ContactForm
            key={isStudio ? "studio" : "cafe"}
            config={config}
            onSubmit={mockSubmit}
          />
          <p className="privacy-note">
            <Leaf size={13} /> Your details stay within this demo experience.
          </p>
        </div>
      </section>

      <section className="reuse-demo">
        <div>
          <span className="eyebrow">ONE COMPONENT · TWO EXPERIENCES</span>
          <p>
            Same reusable contact form, thoughtfully adapted for two different
            businesses.
          </p>
        </div>
        <button
          className="switch-button"
          onClick={() => setIsStudio((v) => !v)}
        >
          {isStudio ? "Back to The Green Cafe" : "Explore Star Studio"}{" "}
          <ArrowUpRight size={16} />
        </button>
      </section>

      <footer>
        <span>© 2026 {config.brandName}. Made with care.</span>
        <span>
          {isStudio
            ? "IDEAS · DESIGN · POSSIBILITY"
            : "GOOD COFFEE · GOOD COMPANY"}{" "}
          <Leaf size={13} />
        </span>
      </footer>
    </main>
  );
}
