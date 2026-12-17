
import React, { useState } from "react";
import { CheckCircle2 } from "lucide-react";
import { sendContactMessage } from "../services/apiServices";

export default function ContactPage() {
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    subject: "",
    message: "",
  });

  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.firstName.trim() || !form.email.trim()) return;

    try {
      setLoading(true);

      await sendContactMessage(form);

      setSent(true);
    } catch (error) {
      console.error("Contact submission failed:", error);
      alert("Unable to send your message. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto max-w-[1380px] px-6 py-20 lg:px-12">
      <div className="grid gap-14 lg:grid-cols-12">

        {/* Left Info + Salon Image */}
        <div className="flex flex-col justify-between lg:col-span-5">
          <div>
            <h1 className="font-serif text-5xl font-normal leading-tight sm:text-7xl">
              Get in Touch
            </h1>

            <p className="mt-4 max-w-xs text-base leading-relaxed text-[#2A1812]/80">
              We look forward to welcoming you
            </p>
          </div>

          <div className="mt-12 grid items-end gap-6 sm:grid-cols-12">
            <div className="space-y-1.5 text-sm text-[#2A1812]/85 sm:col-span-5">
              <p>123-456-7890</p>
              <p>info@mysite.com</p>
              <p>500 Terry Francine Street,</p>
              <p>San Francisco, CA 94158</p>
            </div>

            <div className="sm:col-span-7">
              <img
                src="https://images.unsplash.com/photo-1633681926022-84c23e8cb2d6?auto=format&fit=crop&w=900&q=80"
                alt="Miroir Chic Salon Interior"
                className="aspect-[4/3] w-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* Right Minimalist Underlined Form */}
        <div className="lg:col-span-7 lg:pl-8">
          {sent ? (
            <div className="rounded-2xl border border-[#421912]/20 bg-white/60 p-10 text-center">
              <CheckCircle2 className="mx-auto h-11 w-11 text-[#421912]" />

              <h3 className="mt-4 font-serif text-3xl font-normal">
                Message Sent
              </h3>

              <p className="mx-auto mt-2 max-w-md text-sm text-[#2A1812]/75">
                Thank you, {form.firstName}. Our concierge team will respond to{" "}
                <span className="font-medium text-[#2A1812]">
                  {form.email}
                </span>{" "}
                shortly.
              </p>

              <button
                type="button"
                onClick={() => {
                  setSent(false);
                  setForm({
                    firstName: "",
                    lastName: "",
                    email: "",
                    subject: "",
                    message: "",
                  });
                }}
                className="mt-6 rounded-full bg-[#421912] px-7 py-2.5 text-xs font-medium text-[#FAF5EE]"
              >
                Send Another Message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-8">
              <div className="grid gap-8 sm:grid-cols-2">
                <div>
                  <label className="block text-xs text-[#2A1812]/75">
                    First name *
                  </label>

                  <input
                    type="text"
                    required
                    value={form.firstName}
                    onChange={(e) =>
                      setForm({ ...form, firstName: e.target.value })
                    }
                    className="mt-2 w-full border-b border-[#2A1812]/35 bg-transparent py-2 text-sm outline-none transition focus:border-[#421912]"
                  />
                </div>

                <div>
                  <label className="block text-xs text-[#2A1812]/75">
                    Last name *
                  </label>

                  <input
                    type="text"
                    required
                    value={form.lastName}
                    onChange={(e) =>
                      setForm({ ...form, lastName: e.target.value })
                    }
                    className="mt-2 w-full border-b border-[#2A1812]/35 bg-transparent py-2 text-sm outline-none transition focus:border-[#421912]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs text-[#2A1812]/75">
                  Email *
                </label>

                <input
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) =>
                    setForm({ ...form, email: e.target.value })
                  }
                  className="mt-2 w-full border-b border-[#2A1812]/35 bg-transparent py-2 text-sm outline-none transition focus:border-[#421912]"
                />
              </div>

              <div>
                <label className="block text-xs text-[#2A1812]/75">
                  Subject
                </label>

                <input
                  type="text"
                  value={form.subject}
                  onChange={(e) =>
                    setForm({ ...form, subject: e.target.value })
                  }
                  className="mt-2 w-full border-b border-[#2A1812]/35 bg-transparent py-2 text-sm outline-none transition focus:border-[#421912]"
                />
              </div>

              <div>
                <label className="block text-xs text-[#2A1812]/75">
                  Message
                </label>

                <textarea
                  rows={4}
                  value={form.message}
                  onChange={(e) =>
                    setForm({ ...form, message: e.target.value })
                  }
                  className="mt-2 w-full border-b border-[#2A1812]/35 bg-transparent py-2 text-sm outline-none transition focus:border-[#421912]"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full rounded-full bg-[#421912] py-3.5 text-sm font-medium text-[#FAF5EE] transition hover:bg-[#2E100B] disabled:opacity-60"
              >
                {loading ? "Sending..." : "Send"}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
