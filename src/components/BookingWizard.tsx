import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Check, ChevronRight, ChevronLeft } from "lucide-react";

interface Mission {
  id: string;
  title: string;
  destination: string;
  price: string;
  departure: string;
  duration: string;
  seats: number;
  seatsFilled: number;
}

const cabins = [
  { id: "explorer", label: "Explorer", desc: "Shared cabin · 2 berths · All essentials", multiplier: 1 },
  { id: "pioneer", label: "Pioneer", desc: "Private cabin · Queen berth · Lounge access", multiplier: 1.4 },
  { id: "commander", label: "Commander", desc: "Suite · King berth · Private deck · Butler", multiplier: 2.2 },
];

const steps = ["Mission", "Cabin", "Details", "Confirm"];

export default function BookingWizard({ mission, onClose }: { mission: Mission; onClose: () => void }) {
  const [step, setStep] = useState(0);
  const [cabin, setCabin] = useState("explorer");
  const [form, setForm] = useState({ name: "", email: "", phone: "" });
  const [done, setDone] = useState(false);
  const soldOut = mission.seatsFilled >= mission.seats;

  const basePrice = parseFloat(mission.price.replace(/[^0-9.]/g, ""));
  const sel = cabins.find((c) => c.id === cabin)!;
  const total = (basePrice * sel.multiplier).toFixed(1);

  const next = () => step < 3 ? setStep(step + 1) : setDone(true);
  const back = () => step > 0 && setStep(step - 1);

  return (
    <motion.div
      className="fixed inset-0 z-[110] flex items-center justify-center p-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <motion.div className="absolute inset-0 bg-black/70" onClick={onClose} />
      <motion.div
        className="relative  rounded-3xl w-full max-w-md overflow-hidden z-10"
        initial={{ scale: 0.9, y: 40, filter: "blur(10px)" }}
        animate={{ scale: 1, y: 0, filter: "blur(0px)" }}
        exit={{ scale: 0.9, y: 20 }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      >
        {/* Header */}
        <div className="px-6 pt-6 pb-4 flex items-center justify-between border-b border-white/10">
          <div>
            <p className="text-white/40 text-xs font-body uppercase tracking-widest">{mission.id}</p>
            <h3 className="font-heading italic text-white text-2xl">{mission.title}</h3>
          </div>
          <button onClick={onClose} className=" rounded-full p-2">
            <X className="h-4 w-4 text-white" />
          </button>
        </div>

        {/* Step indicator */}
        <div className="px-6 py-4 flex items-center gap-2">
          {steps.map((s, i) => (
            <div key={s} className="flex items-center gap-2 flex-1">
              <div className={`flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center text-xs font-body font-medium transition-all ${
                i < step ? "bg-white text-black" : i === step ? " text-white border border-white/40" : "bg-white/10 text-white/30"
              }`}>
                {i < step ? <Check className="h-3 w-3" /> : i + 1}
              </div>
              <span className={`text-xs font-body hidden sm:block ${i <= step ? "text-white/80" : "text-white/30"}`}>{s}</span>
              {i < steps.length - 1 && <div className={`flex-1 h-px ${i < step ? "bg-white/40" : "bg-white/10"}`} />}
            </div>
          ))}
        </div>

        {/* Content */}
        <div className="px-6 pb-6 min-h-[220px]">
          <AnimatePresence mode="wait">
            {done ? (
              <motion.div
                key="done"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex flex-col items-center gap-4 py-8 text-center"
              >
                <div className="w-16 h-16 bg-white/10 rounded-full flex items-center justify-center text-4xl animate-float">🚀</div>
                <h4 className="font-heading italic text-white text-3xl">You're Booked!</h4>
                <p className="text-white/60 text-sm font-body font-light">
                  Confirmation sent to <span className="text-white">{form.email}</span>.<br />
                  Welcome aboard {mission.title}, {form.name.split(" ")[0]}.
                </p>
                <button onClick={onClose} className="mt-2  rounded-full px-6 py-2.5 text-sm font-body font-medium text-white hover:scale-105 transition-transform">
                  Done
                </button>
              </motion.div>
            ) : step === 0 ? (
              <motion.div key="s0" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-4 pt-2">
                <p className="text-white/50 text-sm font-body">{soldOut ? "This mission is sold out. Join the waitlist and we'll contact you if a seat opens." : "Review your mission details before proceeding."}</p>
                <div className="grid grid-cols-3 gap-3">
                  {[["Destination", mission.destination], ["Departs", mission.departure], ["Duration", mission.duration]].map(([k, v]) => (
                    <div key={k} className=" rounded-2xl p-3 text-center">
                      <p className="text-white/35 text-[10px] font-body uppercase tracking-wide">{k}</p>
                      <p className="text-white text-xs font-body font-medium mt-0.5">{v}</p>
                    </div>
                  ))}
                </div>
              </motion.div>
            ) : step === 1 ? (
              <motion.div key="s1" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-3 pt-2">
                {cabins.map((c) => (
                  <button key={c.id} onClick={() => setCabin(c.id)}
                    className={`w-full text-left p-3.5 rounded-2xl border transition-all ${cabin === c.id ? " border-white/30" : " border-transparent hover:border-white/20"}`}
                  >
                    <div className="flex justify-between items-center">
                      <span className="font-body font-semibold text-white text-sm">{c.label}</span>
                      <span className="text-white/60 text-xs font-body">${(basePrice * c.multiplier).toFixed(1)}M</span>
                    </div>
                    <p className="text-white/50 text-xs font-body mt-0.5">{c.desc}</p>
                  </button>
                ))}
              </motion.div>
            ) : step === 2 ? (
              <motion.div key="s2" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-3 pt-2">
                {[
                  { key: "name" as const, label: "Full Name", placeholder: "Jane Smith", type: "text" },
                  { key: "email" as const, label: "Email", placeholder: "jane@example.com", type: "email" },
                  { key: "phone" as const, label: "Phone", placeholder: "+1 555 0100", type: "tel" },
                ].map((f) => (
                  <div key={f.key} className="space-y-1">
                    <label className="text-white/40 text-[10px] font-body uppercase tracking-wider">{f.label}</label>
                    <input
                      type={f.type}
                      placeholder={f.placeholder}
                      value={form[f.key]}
                      onChange={(e) => setForm((p) => ({ ...p, [f.key]: e.target.value }))}
                      className="w-full  rounded-2xl px-4 py-2.5 text-sm font-body text-white placeholder-white/25 outline-none focus:ring-1 focus:ring-white/30 bg-transparent"
                    />
                  </div>
                ))}
              </motion.div>
            ) : (
              <motion.div key="s3" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-4 pt-2">
                <div className=" rounded-2xl p-4 space-y-2">
                  {[
                    ["Mission", mission.title],
                    ["Destination", mission.destination],
                    ["Cabin", sel.label],
                    ["Passenger", form.name || "—"],
                    ["Email", form.email || "—"],
                  ].map(([k, v]) => (
                    <div key={k} className="flex justify-between text-sm font-body">
                      <span className="text-white/40">{k}</span>
                      <span className="text-white">{v}</span>
                    </div>
                  ))}
                  <div className="border-t border-white/10 pt-2 flex justify-between font-body font-semibold text-white">
                    <span>Total</span>
                    <span>${total}M</span>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Footer */}
        {!done && (
          <div className="px-6 pb-6 flex gap-3">
            {step > 0 && (
              <button onClick={back} className=" rounded-full px-4 py-2.5 text-sm font-body text-white/70 flex items-center gap-1 hover:text-white transition-colors">
                <ChevronLeft className="h-4 w-4" /> Back
              </button>
            )}
            <button
              onClick={next}
              disabled={step === 2 && (!form.name || !form.email)}
              className="flex-1  rounded-full py-2.5 text-sm font-body font-semibold text-white flex items-center justify-center gap-1.5 hover:scale-[1.02] transition-transform disabled:opacity-40"
            >
              {step === 3 ? (soldOut ? "Join Waitlist" : "Confirm Booking") : "Continue"}
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        )}
      </motion.div>
    </motion.div>
  );
}

