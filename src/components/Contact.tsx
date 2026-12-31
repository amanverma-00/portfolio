"use client";

import { useState } from "react";
import { PiArrowUpBold, PiArrowUpRightBold } from "react-icons/pi";
import styles from "./Hero.module.css";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<
    "idle" | "success" | "error"
  >("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus("idle");

    try {
      // Using Web3Forms API to send email
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: "9103d773-248c-4c0d-97a5-46a6fc8535ed", // Web3Forms access key
          name: formData.name,
          email: formData.email,
          message: formData.message,
          subject: `Portfolio Contact from ${formData.name}`,
          from_name: "Portfolio Contact Form",
          to_email: "vermaaman1072@gmail.com",
        }),
      });

      const data = await response.json();

      if (data.success) {
        setSubmitStatus("success");
        setFormData({ name: "", email: "", message: "" });
        setTimeout(() => setSubmitStatus("idle"), 5000);
      } else {
        setSubmitStatus("error");
      }
    } catch (error) {
      console.error("Error submitting form:", error);
      setSubmitStatus("error");
    } finally {
      setIsSubmitting(false);
    }
  };

  const socialLinks = [
    { href: "https://github.com/amanverma-00", label: "GitHub" },
    {
      href: "https://www.linkedin.com/in/aman-verma-563937294/",
      label: "LinkedIn",
    },
    { href: "https://www.instagram.com/_.amanverma_00/", label: "Instagram" },
  ];

  const fieldStyle =
    "block w-full border-b border-blue-100/25 bg-transparent py-3 text-base text-white placeholder:text-white/40 focus:border-blue-200 focus:outline-none";

  return (
    <footer
      id="contact"
      aria-labelledby="contact-heading"
      className="relative isolate scroll-mt-20 overflow-hidden pt-12 pb-32 [--rise:5rem] md:pt-20 md:pb-44 md:[--rise:7rem]"
    >
      <div className="relative z-10 mx-auto max-w-6xl px-6 sm:px-10">
        <div className="grid gap-10 border-t border-blue-100/15 pt-12 md:grid-cols-2 md:gap-16 md:pt-16">
          <div>
            <h2
              id="contact-heading"
              className="font-serif text-5xl tracking-[-0.05em] lg:text-7xl"
            >
              Get in <span className="text-blue-200 italic">touch</span>
            </h2>
            <p className="mt-5 max-w-[35ch] leading-relaxed text-white/65">
              Have a question about my work or a project in mind? Send me a
              message.
            </p>
            <a
              href="mailto:vermaaman1072@gmail.com"
              className="mt-5 inline-flex items-center gap-2 text-blue-200 hover:text-white sm:text-lg"
            >
              vermaaman1072@gmail.com <PiArrowUpRightBold aria-hidden="true" />
            </a>
            <div className="mt-6 flex flex-wrap gap-x-6 text-sm md:mt-12">
              {socialLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1 py-2 text-white/75 hover:text-blue-200"
                >
                  {link.label}{" "}
                  <PiArrowUpRightBold
                    aria-hidden="true"
                    className="text-blue-200/70"
                  />
                </a>
              ))}
            </div>
          </div>
          <form onSubmit={handleSubmit} className="grid gap-7">
            {(["name", "email"] as const).map((field) => (
              <div key={field}>
                <label htmlFor={field} className="text-sm font-medium">
                  {field === "name" ? "Name" : "Email"}
                </label>
                <input
                  id={field}
                  name={field}
                  autoComplete={field}
                  type={field === "email" ? "email" : "text"}
                  required
                  className={fieldStyle}
                  placeholder={
                    field === "name" ? "Your name" : "you@example.com"
                  }
                  value={formData[field]}
                  onChange={(e) =>
                    setFormData({ ...formData, [field]: e.target.value })
                  }
                />
              </div>
            ))}
            <div>
              <label htmlFor="message" className="text-sm font-medium">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                rows={3}
                required
                className={fieldStyle}
                placeholder="What would you like to talk about?"
                value={formData.message}
                onChange={(e) =>
                  setFormData({ ...formData, message: e.target.value })
                }
              />
            </div>
            <div className="flex flex-wrap items-center gap-4">
              <button
                type="submit"
                disabled={isSubmitting}
                className="flex cursor-pointer items-center gap-3 rounded-md bg-blue-100 px-5 py-3.5 text-sm font-medium text-black transition-colors hover:bg-white disabled:cursor-wait disabled:opacity-60"
              >
                {isSubmitting ? "Sending..." : "Send message"}{" "}
                <PiArrowUpRightBold aria-hidden="true" />
              </button>
              <p role="status" className="text-sm text-blue-100">
                {submitStatus === "success" && "Thanks! Your message was sent."}
                {submitStatus === "error" &&
                  "Could not send your message. Try again or email me directly."}
              </p>
            </div>
          </form>
        </div>
        <div className="mt-14 flex flex-wrap items-center justify-between gap-3 border-t border-blue-100/15 pt-5 text-sm text-white/60 md:mt-20">
          <small className="text-sm">&copy; {new Date().getFullYear()} Aman Verma</small>
          <a
            href="#home"
            className="flex items-center gap-2 py-2 text-white/85 hover:text-blue-200"
          >
            Back to top <PiArrowUpBold aria-hidden="true" />
          </a>
        </div>
      </div>
      <div aria-hidden="true" className={styles.horizon} />
    </footer>
  );
}
