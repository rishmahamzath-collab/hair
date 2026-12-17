
import React, { useState, useEffect } from "react";
import { X } from "lucide-react";
import { sendLoginRequest } from "../services/apiServices";

export default function LoginModal({ isOpen, onClose }) {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setSubmitted(false);
  }, [isOpen]);

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!email.trim()) return;

    try {
      setLoading(true);

      await sendLoginRequest(email);

      setSubmitted(true);
    } catch (error) {
      console.error("Login request failed:", error);
      alert("Unable to submit your login request. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md rounded-2xl bg-[#FAF5EE] p-8 text-center text-[#2A1812] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="rounded-full p-1 text-[#2A1812]/70 hover:bg-[#2A1812]/10"
            aria-label="Close login modal"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <h3 className="font-serif text-4xl font-normal">
          Client Portal
        </h3>

        <p className="mt-2 text-sm text-[#2A1812]/75">
          Sign in to manage upcoming salon sessions and stylist preferences.
        </p>

        {submitted ? (
          <div className="mt-6 rounded-xl bg-[#F5DFC2]/70 p-4 text-sm">
            Your login request has been saved for{" "}
            <span className="font-medium">{email}</span>.
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-6 space-y-4 text-left">
            <div>
              <label className="block text-xs font-medium text-[#2A1812]/75">
                Email Address
              </label>

              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="mt-1.5 w-full rounded-lg border border-[#2A1812]/25 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-[#421912]"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-full bg-[#421912] py-3 text-sm font-medium text-[#FAF5EE] transition hover:bg-[#2E100B] disabled:opacity-60"
            >
              {loading ? "Submitting..." : "Continue"}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
