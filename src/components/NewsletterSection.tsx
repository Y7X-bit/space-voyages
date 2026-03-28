import { motion, useInView, AnimatePresence } from "framer-motion";
import { useRef, useState } from "react";
import { ArrowUpRight, Rocket, CheckCircle2 } from "lucide-react";

const perks = [
  "Priority mission announcements",
  "Exclusive pre-launch pricing",
];

const NewsletterSection = () => {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 1200);
  };

  return (
    <section className="relative z-10 px-6 lg:px-10 py-6">
      <div ref={ref} className="relative max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="w-full max-w-3xl lg:max-w-4xl min-w-0  rounded-2xl p-4 md:p-5"
        >
          <div className="grid md:grid-cols-[1fr_0.95fr] gap-4 md:gap-5 items-start">
            <div>
              <div className=" rounded-2xl p-2.5 w-fit mb-4">
                <Rocket className="h-5 w-5 text-white/80" />
              </div>

              <h2 className="font-heading italic text-foreground text-3xl md:text-[2.3rem] leading-tight tracking-[-0.4px] mb-3">
                Reserve Your Position Among the Stars
              </h2>

              <p className="text-white/70 font-body font-light text-sm md:text-base leading-relaxed mb-4 max-w-lg">
                Join the waitlist for early seat access and launch updates.
              </p>

              <ul className="flex flex-col gap-1.5">
                {perks.map((perk) => (
                  <li key={perk} className="flex items-start gap-2.5">
                    <CheckCircle2 className="h-4 w-4 text-white/60 mt-0.5 shrink-0" />
                    <span className="text-white/75 font-body text-sm md:text-base leading-snug">{perk}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <AnimatePresence mode="wait">
                {!submitted ? (
                  <motion.form
                    key="form"
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -16 }}
                    transition={{ duration: 0.3 }}
                    onSubmit={handleSubmit}
                    className="flex flex-col gap-3"
                  >
                    <div className="flex flex-col gap-2">
                      <label className="text-white/40 font-body text-xs uppercase tracking-widest">Full Name</label>
                      <input
                        type="text"
                        placeholder="Your name"
                        className=" rounded-2xl px-4 py-3 bg-transparent text-white font-body text-sm placeholder:text-white/25 outline-none"
                      />
                    </div>

                    <div className="flex flex-col gap-2">
                      <label className="text-white/40 font-body text-xs uppercase tracking-widest">Email Address</label>
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@example.com"
                        required
                        className=" rounded-2xl px-4 py-3 bg-transparent text-white font-body text-sm placeholder:text-white/25 outline-none"
                      />
                    </div>

                    <div className="flex flex-col gap-2">
                      <label className="text-white/40 font-body text-xs uppercase tracking-widest">Preferred Destination</label>
                      <select
                        className=" rounded-2xl px-4 py-3 bg-transparent text-white/70 font-body text-sm outline-none cursor-pointer"
                        style={{ backgroundImage: "none" }}
                      >
                        <option value="" style={{ background: "#0a1428" }}>Select destination</option>
                        <option value="lunar" style={{ background: "#0a1428" }}>Lunar Orbit</option>
                        <option value="mars" style={{ background: "#0a1428" }}>Mars Surface</option>
                        <option value="europa" style={{ background: "#0a1428" }}>Europa</option>
                        <option value="deep" style={{ background: "#0a1428" }}>Deep Space</option>
                      </select>
                    </div>

                    <button
                      type="submit"
                      disabled={loading}
                      className=" rounded-2xl px-5 py-3 text-white font-body font-semibold text-sm flex items-center justify-center gap-2 mt-1 disabled:opacity-50 transition-opacity"
                    >
                      {loading ? (
                        <motion.div
                          animate={{ rotate: 360 }}
                          transition={{ duration: 0.8, repeat: Infinity, ease: "linear" }}
                          className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full"
                        />
                      ) : (
                        <>
                          Join the Waitlist
                          <ArrowUpRight className="h-4 w-4" />
                        </>
                      )}
                    </button>
                  </motion.form>
                ) : (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.4 }}
                    className="flex flex-col items-center text-center gap-4 py-8"
                  >
                    <div className=" rounded-full p-4">
                      <Rocket className="h-7 w-7 text-white" />
                    </div>
                    <div>
                      <h3 className="font-heading italic text-white text-3xl tracking-tight mb-2">You're on the list.</h3>
                      <p className="text-white/55 font-body font-light text-sm leading-relaxed max-w-xs mx-auto">
                        Welcome to the crew. Watch your inbox for mission briefings and your exclusive seat access code.
                      </p>
                    </div>
                    <div className=" rounded-2xl px-5 py-2.5">
                      <span className="text-white/60 font-body text-xs">
                        Confirmation sent to <span className="text-white font-semibold">{email}</span>
                      </span>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

        </motion.div>
      </div>
    </section>
  );
};

export default NewsletterSection;

