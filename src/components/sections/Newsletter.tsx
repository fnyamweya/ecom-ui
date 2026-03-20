"use client";

import { useState, FormEvent } from "react";
import Button from "@/components/ui/Button";
import { MailIcon } from "@/components/ui/Icons";

export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!email || !email.includes("@")) {
      setStatus("error");
      return;
    }
    // Simulate submission
    setStatus("success");
    setEmail("");
  };

  return (
    <section className="py-16 sm:py-20 lg:py-24 bg-surface-warm" aria-labelledby="newsletter-heading">
      <div className="max-w-xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="w-12 h-12 rounded-xl bg-brand-100 flex items-center justify-center text-brand-700 mx-auto mb-5">
          <MailIcon className="w-6 h-6" />
        </div>
        <h2 id="newsletter-heading" className="font-display text-2xl sm:text-3xl font-semibold text-brand-950 mb-3">
          Stay in the know
        </h2>
        <p className="text-sm text-brand-500 mb-8 max-w-md mx-auto">
          Be the first to hear about new collections, exclusive offers, and
          behind-the-scenes stories. No spam, ever.
        </p>

        {status === "success" ? (
          <div className="bg-green-50 border border-green-200 rounded-xl px-6 py-4">
            <p className="text-sm font-medium text-green-800">
              Welcome to AURELÍA! Check your inbox for a special welcome offer.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <label htmlFor="newsletter-email" className="sr-only">
              Email address
            </label>
            <input
              id="newsletter-email"
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (status === "error") setStatus("idle");
              }}
              aria-invalid={status === "error"}
              aria-describedby={status === "error" ? "email-error" : undefined}
              className={`flex-1 px-4 py-3 text-sm rounded-lg border bg-white transition-colors focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent ${
                status === "error"
                  ? "border-red-400 text-red-900"
                  : "border-brand-200 text-brand-950 placeholder:text-brand-400"
              }`}
            />
            <Button type="submit" size="md" className="shrink-0">
              Subscribe
            </Button>
          </form>
        )}
        {status === "error" && (
          <p id="email-error" className="mt-2 text-xs text-red-600" role="alert">
            Please enter a valid email address.
          </p>
        )}
        <p className="text-xs text-brand-400 mt-4">
          By subscribing you agree to our{" "}
          <a href="/privacy" className="underline hover:text-brand-600 transition-colors">
            Privacy Policy
          </a>
        </p>
      </div>
    </section>
  );
}
