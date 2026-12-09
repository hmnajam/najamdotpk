"use client";

import { useState, type FormEvent } from "react";

export default function FooterNewsletter() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail("");
  };

  return (
    <div className="w-full max-w-[360px]">
      <p className="text-[13.5px] font-medium leading-[1.55] text-white/95">
        Stay updated on how the future of technology is shaping.
      </p>

      <form
        onSubmit={handleSubmit}
        className="mt-4 flex flex-col gap-2.5 sm:flex-row sm:items-center"
      >
        <input
          type="email"
          required
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            if (subscribed) setSubscribed(false);
          }}
          placeholder="Enter your email here"
          aria-label="Email address"
          className="w-full flex-1 rounded-[8px] border border-white/20 bg-white/[0.04] px-3.5 py-2.5 text-[13px] text-white placeholder:text-white/45 outline-none transition-all duration-200 focus:border-[#a78bfa] focus:bg-white/[0.07] focus:ring-2 focus:ring-[#a78bfa]/20"
        />

        <button
          type="submit"
          className="shrink-0 cursor-pointer rounded-[8px] border border-white/20 bg-white px-5 py-2.5 text-[12.5px] font-semibold tracking-[0.02em] text-[#0d0d10] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-[#c4b5fd] hover:bg-[#c4b5fd]"
        >
          Submit
        </button>
      </form>

      {subscribed && (
        <p className="mt-2.5 text-[12px] text-[#c4b5fd]">
          Subscribed — thank you for joining najam.pk updates.
        </p>
      )}
    </div>
  );
}
