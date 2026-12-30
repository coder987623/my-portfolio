
"use client";

import { useState } from "react";
import { createClient } from "@/lib/supabase/client";

export default function ContactForm() {
  const [supabase] = useState(() => createClient());
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState("");

  async function handleSubmit(event) {
    event.preventDefault();

    setLoading(true);
    setStatus("");

    const formData = new FormData(event.target);

    const name = formData.get("name").trim();
    const email = formData.get("email").trim();
    const message = formData.get("message").trim();

    const { error } = await supabase
      .from("contact_messages")
      .insert([{ name, email, message }]);

    setLoading(false);

    if (error) {
      setStatus("Sorry, your message could not be sent. Please try again.");
      console.error(error);
      return;
    }

    setStatus("Your message was sent successfully!");
    event.target.reset();
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="mx-auto max-w-2xl space-y-6 rounded-2xl border border-gray-200 bg-gray-50 p-8 shadow-sm sm:p-10"
    >
      <div>
        <label className="mb-2 block font-medium text-gray-700">
          Your Name
        </label>
        <input
          name="name"
          type="text"
          required
          maxLength={100}
          placeholder="Enter your name"
          className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
        />
      </div>

      <div>
        <label className="mb-2 block font-medium text-gray-700">
          Your Email
        </label>
        <input
          name="email"
          type="email"
          required
          maxLength={254}
          placeholder="Enter your email"
          className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
        />
      </div>

      <div>
        <label className="mb-2 block font-medium text-gray-700">
          Your Message
        </label>
        <textarea
          name="message"
          rows="5"
          required
          maxLength={5000}
          placeholder="Write your message..."
          className="w-full resize-y rounded-lg border border-gray-300 bg-white px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
        />
      </div>

      <button
        type="submit"
        disabled={loading}
        className="w-full rounded-lg bg-gray-900 px-6 py-4 font-semibold text-white transition hover:bg-blue-600 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {loading ? "Sending..." : "Send Message"}
      </button>

      {status && (
        <p role="status" className="text-center text-sm text-gray-700">
          {status}
        </p>
      )}
    </form>
  );
}
