
import React, { useState, useEffect } from "react";
import { X, CheckCircle2 } from "lucide-react";
import { SERVICE_CATEGORIES, STYLISTS } from "../data/salonData.js";
import { createBooking } from "../services/apiServices";

export default function BookingModal({
  isOpen,
  initialService,
  onClose,
}) {
  const allServices = SERVICE_CATEGORIES.flatMap((cat) => cat.items);

  const [selectedService, setSelectedService] = useState(
    initialService || "Women's Cut & Style"
  );

  const [selectedStylist, setSelectedStylist] = useState(
    STYLISTS[2].name
  );

  const [bookingDate, setBookingDate] = useState("2026-12-20");
  const [bookingTime, setBookingTime] = useState("11:00 AM");
  const [clientName, setClientName] = useState("");
  const [clientEmail, setClientEmail] = useState("");
  const [confirmed, setConfirmed] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (initialService) {
      setSelectedService(initialService);
    }

    setConfirmed(false);
  }, [initialService, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!clientName.trim() || !clientEmail.trim()) return;

    try {
      setLoading(true);

      await createBooking({
        service: selectedService,
        stylist: selectedStylist,
        date: bookingDate,
        time: bookingTime,
        clientName,
        clientEmail,
      });

      setConfirmed(true);
    } catch (error) {
      console.error("Booking failed:", error);
      alert("Unable to book your appointment. Please try again.");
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
        className="w-full max-w-lg rounded-2xl bg-[#FAF5EE] p-7 text-[#2A1812] shadow-2xl sm:p-9"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-[#421912]/70">
              Miroir Chic Reservations
            </p>

            <h3 className="mt-1 font-serif text-3xl font-normal">
              Book Your Session
            </h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="rounded-full p-1.5 text-[#2A1812]/70 hover:bg-[#2A1812]/10"
            aria-label="Close booking modal"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {confirmed ? (
          <div className="py-8 text-center">
            <CheckCircle2 className="mx-auto h-12 w-12 text-[#421912]" />

            <h4 className="mt-4 font-serif text-3xl font-normal">
              Session Reserved
            </h4>

            <p className="mt-2 text-sm text-[#2A1812]/80">
              We look forward to welcoming you,{" "}
              <span className="font-medium">{clientName}</span>.
            </p>

            <div className="mt-5 space-y-1.5 rounded-xl bg-[#F5DFC2]/60 p-4 text-left text-xs">
              <p>
                <span className="font-semibold">Service:</span>{" "}
                {selectedService}
              </p>

              <p>
                <span className="font-semibold">Stylist:</span>{" "}
                {selectedStylist}
              </p>

              <p>
                <span className="font-semibold">Date &amp; Time:</span>{" "}
                {bookingDate} at {bookingTime}
              </p>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="mt-6 rounded-full bg-[#421912] px-8 py-2.5 text-xs font-medium text-[#FAF5EE]"
            >
              Done
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <div>
              <label className="block text-xs font-medium text-[#2A1812]/75">
                Select Service
              </label>

              <select
                value={selectedService}
                onChange={(e) => setSelectedService(e.target.value)}
                className="mt-1.5 w-full rounded-lg border border-[#2A1812]/20 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-[#421912]"
              >
                {allServices.map((srv) => (
                  <option key={srv.id} value={srv.title}>
                    {srv.title} ({srv.price} • {srv.duration})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-medium text-[#2A1812]/75">
                Preferred Stylist
              </label>

              <select
                value={selectedStylist}
                onChange={(e) => setSelectedStylist(e.target.value)}
                className="mt-1.5 w-full rounded-lg border border-[#2A1812]/20 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-[#421912]"
              >
                {STYLISTS.map((st) => (
                  <option key={st.name} value={st.name}>
                    {st.name} — {st.role}
                  </option>
                ))}
              </select>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-medium text-[#2A1812]/75">
                  Date
                </label>

                <input
                  type="date"
                  value={bookingDate}
                  onChange={(e) => setBookingDate(e.target.value)}
                  className="mt-1.5 w-full rounded-lg border border-[#2A1812]/20 bg-white px-3.5 py-2 text-sm outline-none focus:border-[#421912]"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-[#2A1812]/75">
                  Time
                </label>

                <select
                  value={bookingTime}
                  onChange={(e) => setBookingTime(e.target.value)}
                  className="mt-1.5 w-full rounded-lg border border-[#2A1812]/20 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-[#421912]"
                >
                  <option>10:00 AM</option>
                  <option>11:00 AM</option>
                  <option>1:30 PM</option>
                  <option>3:00 PM</option>
                  <option>5:00 PM</option>
                </select>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-medium text-[#2A1812]/75">
                  Your Name *
                </label>

                <input
                  type="text"
                  required
                  placeholder="Camille Laurent"
                  value={clientName}
                  onChange={(e) => setClientName(e.target.value)}
                  className="mt-1.5 w-full rounded-lg border border-[#2A1812]/20 bg-white px-3.5 py-2 text-sm outline-none focus:border-[#421912]"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-[#2A1812]/75">
                  Email *
                </label>

                <input
                  type="email"
                  required
                  placeholder="camille@example.com"
                  value={clientEmail}
                  onChange={(e) => setClientEmail(e.target.value)}
                  className="mt-1.5 w-full rounded-lg border border-[#2A1812]/20 bg-white px-3.5 py-2 text-sm outline-none focus:border-[#421912]"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="mt-2 w-full rounded-full bg-[#421912] py-3 text-sm font-medium text-[#FAF5EE] transition hover:bg-[#2E100B] disabled:opacity-60"
            >
              {loading ? "Booking..." : "Confirm Appointment"}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
