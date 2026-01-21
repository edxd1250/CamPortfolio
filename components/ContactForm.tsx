"use client";

import type { ChangeEvent, FormEvent } from "react";
import { useState } from "react";
import Button from "@/components/Button";

const defaultState = {
  parentName: "",
  swimmerAge: "",
  experience: "Not sure",
  message: "",
};

type FormState = typeof defaultState;

export default function ContactForm() {
  const [formState, setFormState] = useState<FormState>(defaultState);
  const [confirmation, setConfirmation] = useState("");

  function handleChange(
    event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) {
    const { name, value } = event.target;
    setFormState((prev) => ({ ...prev, [name]: value }));
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const body = [
      `Parent name: ${formState.parentName}`,
      `Swimmer age: ${formState.swimmerAge}`,
      `Experience level: ${formState.experience}`,
      "",
      formState.message,
    ].join("\n");

    const mailto = `mailto:cameron.nelson5445@gmail.com?subject=${encodeURIComponent(
      "Swim Training Inquiry"
    )}&body=${encodeURIComponent(body)}`;

    window.location.href = mailto;
    setConfirmation(
      "Thanks — your email client should open with the message pre-filled."
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {/* To switch to the API route later, replace the mailto flow with:
          await fetch("/api/contact", { method: "POST", body: JSON.stringify(formState) });
          and handle success states in the UI.
      */}
      <div>
        <label className="text-sm font-medium text-navy" htmlFor="parentName">
          Parent name
        </label>
        <input
          id="parentName"
          name="parentName"
          required
          value={formState.parentName}
          onChange={handleChange}
          className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3 text-sm text-navy shadow-sm focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/30"
          placeholder="Parent or guardian name"
        />
      </div>
      <div>
        <label className="text-sm font-medium text-navy" htmlFor="swimmerAge">
          Swimmer age
        </label>
        <input
          id="swimmerAge"
          name="swimmerAge"
          required
          value={formState.swimmerAge}
          onChange={handleChange}
          className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3 text-sm text-navy shadow-sm focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/30"
          placeholder="Age"
        />
      </div>
      <div>
        <label className="text-sm font-medium text-navy" htmlFor="experience">
          Experience level
        </label>
        <select
          id="experience"
          name="experience"
          value={formState.experience}
          onChange={handleChange}
          className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3 text-sm text-navy shadow-sm focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/30"
        >
          <option>Fundamentals</option>
          <option>Technique Development</option>
          <option>Performance Preparation</option>
          <option>Not sure</option>
        </select>
      </div>
      <div>
        <label className="text-sm font-medium text-navy" htmlFor="message">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={5}
          value={formState.message}
          onChange={handleChange}
          className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3 text-sm text-navy shadow-sm focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/30"
          placeholder="Share goals, schedule, or questions."
        />
      </div>
      <Button type="submit" className="w-full">
        Send inquiry
      </Button>
      {confirmation && (
        <p className="text-sm font-medium text-navy">{confirmation}</p>
      )}
    </form>
  );
}
