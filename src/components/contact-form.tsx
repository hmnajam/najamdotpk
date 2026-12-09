"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import CustomDropdown from "@/components/custom-dropdown";

const DEPARTMENTS = [
  "AI & Product Engineering",
  "Enterprise Consulting",
  "Cloud & Data Transformation",
  "Partnerships & Alliances",
  "General Inquiry",
];

type FormState = {
  firstName: string;
  lastName: string;
  email: string;
  company: string;
  phone: string;
  country: string;
  department: string;
  message: string;
  consent: boolean;
};

const INITIAL_FORM: FormState = {
  firstName: "",
  lastName: "",
  email: "",
  company: "",
  phone: "",
  country: "",
  department: "",
  message: "",
  consent: false,
};

const inputBaseClass =
  "w-full rounded-[6px] border border-[#6b7280]/70 bg-white px-3.5 py-2.5 text-[13.5px] text-[#111111] placeholder:text-[#9ca3af] outline-none transition-colors duration-200 focus:border-[#9b4dca] focus:ring-2 focus:ring-[#9b4dca]/15";

const labelBaseClass =
  "mb-1.5 block text-[12.5px] font-medium text-[#111111]";

export default function ContactForm() {
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(true);
    setForm(INITIAL_FORM);
  };

  return (
    <div className="w-full rounded-[14px] bg-white p-7 text-[#111111] shadow-[0_24px_70px_rgba(0,0,0,0.45)] sm:p-9">
      {submitted && (
        <div className="mb-6 rounded-[8px] border border-[#9b4dca]/25 bg-[#faf5fc] px-4 py-3 text-[13.5px] text-[#4c1d95]">
          Thank you for reaching out to <span className="font-semibold">najam.pk</span>. Our team will connect with you shortly.
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* First Name & Last Name */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="contact-first-name" className={labelBaseClass}>
              First name*
            </label>
            <input
              id="contact-first-name"
              type="text"
              required
              value={form.firstName}
              onChange={(e) =>
                setForm((prev) => ({ ...prev, firstName: e.target.value }))
              }
              placeholder="Enter your first name"
              className={inputBaseClass}
            />
          </div>

          <div>
            <label htmlFor="contact-last-name" className={labelBaseClass}>
              Last name
            </label>
            <input
              id="contact-last-name"
              type="text"
              value={form.lastName}
              onChange={(e) =>
                setForm((prev) => ({ ...prev, lastName: e.target.value }))
              }
              placeholder="Enter your last name"
              className={inputBaseClass}
            />
          </div>
        </div>

        {/* Email & Company Name */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="contact-email" className={labelBaseClass}>
              Email*
            </label>
            <input
              id="contact-email"
              type="email"
              required
              value={form.email}
              onChange={(e) =>
                setForm((prev) => ({ ...prev, email: e.target.value }))
              }
              placeholder="Enter a valid company email"
              className={inputBaseClass}
            />
          </div>

          <div>
            <label htmlFor="contact-company" className={labelBaseClass}>
              Company name
            </label>
            <input
              id="contact-company"
              type="text"
              value={form.company}
              onChange={(e) =>
                setForm((prev) => ({ ...prev, company: e.target.value }))
              }
              placeholder="Enter the name of your company"
              className={inputBaseClass}
            />
          </div>
        </div>

        {/* Phone Number */}
        <div>
          <label htmlFor="contact-phone" className={labelBaseClass}>
            Phone number*
          </label>
          <input
            id="contact-phone"
            type="tel"
            required
            value={form.phone}
            onChange={(e) =>
              setForm((prev) => ({ ...prev, phone: e.target.value }))
            }
            placeholder="Enter a valid phone number with appropriate country code"
            className={inputBaseClass}
          />
        </div>

        {/* Country / Region */}
        <div>
          <label htmlFor="contact-country" className={labelBaseClass}>
            Country/Region*
          </label>
          <input
            id="contact-country"
            type="text"
            required
            value={form.country}
            onChange={(e) =>
              setForm((prev) => ({ ...prev, country: e.target.value }))
            }
            placeholder="Enter your country of residence"
            className={inputBaseClass}
          />
        </div>

        {/* Department Custom Dropdown */}
        <div>
          <label htmlFor="contact-department" className={labelBaseClass}>
            Which department would you like to connect with?*
          </label>
          <CustomDropdown
            id="contact-department"
            name="department"
            required
            value={form.department}
            onChange={(val) =>
              setForm((prev) => ({ ...prev, department: val }))
            }
            options={DEPARTMENTS}
            placeholder="Please Select"
            variant="light"
          />
        </div>

        {/* Message */}
        <div>
          <label htmlFor="contact-message" className={labelBaseClass}>
            Message
          </label>
          <textarea
            id="contact-message"
            rows={4}
            value={form.message}
            onChange={(e) =>
              setForm((prev) => ({ ...prev, message: e.target.value }))
            }
            placeholder="Please enter your query in detail"
            className={`${inputBaseClass} resize-y`}
          />
        </div>

        {/* Privacy Consent Checkbox */}
        <div className="pt-1">
          <label className="flex cursor-pointer items-start gap-2.5 text-[12px] leading-[1.5] text-[#111111]">
            <input
              type="checkbox"
              required
              checked={form.consent}
              onChange={(e) =>
                setForm((prev) => ({ ...prev, consent: e.target.checked }))
              }
              className="mt-0.5 h-4 w-4 shrink-0 cursor-pointer rounded-[3px] border-[#6b7280] accent-[#232735]"
            />
            <span>
              I consent to najam.pk collecting and processing my information in
              accordance with the{" "}
              <Link
                href="#privacy-policy"
                className="font-medium underline underline-offset-2 hover:text-[#7b2fb3]"
              >
                Privacy Policy
              </Link>
              .*
            </span>
          </label>
        </div>

        {/* Submit Button */}
        <div className="pt-2">
          <button
            type="submit"
            className="inline-flex cursor-pointer items-center justify-center rounded-[6px] bg-[#232735] px-10 py-3 text-[12px] font-semibold uppercase tracking-[0.08em] text-white transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-[#11141f] hover:shadow-[0_10px_24px_rgba(35,39,53,0.28)]"
          >
            SUBMIT
          </button>
        </div>
      </form>
    </div>
  );
}
