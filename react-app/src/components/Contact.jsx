import { useState } from "react";

const email = "gauravu374@gmail.com";

export default function Contact() {
  const [copied, setCopied] = useState(false);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  return (
    <section id="contact">
      <h2>Contact</h2>
      <p>I'm open to placement opportunities. Feel free to get in touch.</p>
      <p>Email: <a href={`mailto:${email}`}>{email}</a></p>
      <button type="button" id="copy-email" onClick={copyEmail}>
        {copied ? "Copied!" : "Copy email"}
      </button>
    </section>
  );
}