"use client";

import { useState } from "react";
import { siteData } from "@/lib/data";

export default function Contact() {
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("submitting");
    
    const form = e.currentTarget;
    const data = new FormData(form);

    try {
      // REPLACE THE URL BELOW WITH YOUR FORMSPREE URL
      const response = await fetch("https://formspree.io/f/mkjryenj", {
        method: "POST",
        body: data,
        headers: {
          Accept: "application/json",
        },
      });

      if (response.ok) {
        setStatus("success");
        form.reset();
      } else {
        setStatus("error");
      }
    } catch (error) {
      setStatus("error");
    }
  };

  return (
    <section id="contact" className="animate-fade-up px-6 py-32 mx-auto max-w-2xl text-center">
      <h2 className="mono text-sm text-[var(--highlight)] mb-4">04. What's Next?</h2>
      <h3 className="text-fluid-h2 font-bold mb-6">Let's talk.</h3>
      <p className="text-[var(--muted)] mb-10 max-w-md mx-auto">
        Whether you have a question, a project idea, or just want to say hi, my inbox is always open.
      </p>

      <form onSubmit={handleSubmit} className="flex flex-col gap-4 text-left max-w-md mx-auto">
        <div className="flex flex-col gap-2">
          <label htmlFor="name" className="mono text-sm text-[var(--muted)]">Name</label>
          <input 
            type="text" 
            id="name" 
            name="name" 
            required 
            className="bg-[var(--card)] border border-[var(--border)] p-3 text-[var(--text)] focus:outline-none focus:border-[var(--highlight)]"
          />
        </div>
        
        <div className="flex flex-col gap-2">
          <label htmlFor="email" className="mono text-sm text-[var(--muted)]">Email</label>
          <input 
            type="email" 
            id="email" 
            name="email" 
            required 
            className="bg-[var(--card)] border border-[var(--border)] p-3 text-[var(--text)] focus:outline-none focus:border-[var(--highlight)]"
          />
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor="message" className="mono text-sm text-[var(--muted)]">Message</label>
          <textarea 
            id="message" 
            name="message" 
            required 
            rows={5}
            className="bg-[var(--card)] border border-[var(--border)] p-3 text-[var(--text)] focus:outline-none focus:border-[var(--highlight)] resize-none"
          />
        </div>

        <button 
          type="submit" 
          disabled={status === "submitting"}
          className="mono mt-4 flex min-h-[44px] items-center justify-center bg-[var(--highlight)] px-6 text-sm font-bold text-black transition-opacity hover:opacity-80 disabled:opacity-50"
        >
          {status === "submitting" ? "Sending..." : "Send Message"}
        </button>

        {status === "success" && (
          <p className="text-green-500 text-center mono text-sm mt-4">Message sent successfully!</p>
        )}
        {status === "error" && (
          <p className="text-red-500 text-center mono text-sm mt-4">Something went wrong. Please try again.</p>
        )}
      </form>
    </section>
  );
}