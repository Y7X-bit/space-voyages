import { useState, useEffect } from "react";
import { motion, AnimatePresence, useMotionValue, useSpring } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "Voyages", href: "#voyages" },
  { label: "Science", href: "#science" },
  { label: "Technology", href: "#technology" },
  { label: "Safety", href: "#safety" },
];

// Magnetic button wrapper
const MagneticButton = ({ children, className, onClick }: { children: React.ReactNode; className?: string; onClick?: () => void }) => {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 300, damping: 20 });
  const sy = useSpring(y, { stiffness: 300, damping: 20 });

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - rect.left - rect.width / 2) * 0.3);
    y.set((e.clientY - rect.top - rect.height / 2) * 0.3);
  };
  const handleLeave = () => { x.set(0); y.set(0); };

  return (
    <motion.div style={{ x: sx, y: sy }} onMouseMove={handleMove} onMouseLeave={handleLeave} onClick={onClick} className={className}>
      {children}
    </motion.div>
  );
};

const SpaceNavbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const scrollToId = (href: string) => {
    const id = href.replace("#", "");
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  useEffect(() => {
    const handler = (e: KeyboardEvent) => { if (e.key === "Escape") setMobileOpen(false); };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen]);

  return (
    <>
      <motion.nav
        className="fixed top-0 left-0 right-0 z-[120] px-6 lg:px-12 py-3"
      >
        <motion.div className="flex items-center justify-between">
          <button
            className="text-[11px] md:text-xs font-body uppercase tracking-[0.24em] text-white/80 hover:text-white transition-colors"
            onClick={() => scrollToId("#home")}
            aria-label="Go to home"
          >
            Space Voyages
          </button>

          {/* Center pill â€” desktop */}
          <motion.div
            className="hidden md:flex glass-chip rounded-full px-2 py-1.5 items-center gap-0.5"
            initial={{ opacity: 0, y: -20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
          >
            {navLinks.map((link, i) => (
              <motion.button
                key={link.href}
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 + i * 0.07 }}
                className="relative px-3.5 py-1.5 text-sm font-medium font-body text-white/80 hover:text-white transition-colors rounded-full overflow-hidden group"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => scrollToId(link.href)}
              >
                <motion.span
                  className="absolute inset-0 rounded-full bg-white/10"
                  initial={{ scale: 0, opacity: 0 }}
                  whileHover={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 0.2 }}
                />
                <span className="relative z-10">{link.label}</span>
              </motion.button>
            ))}
            <MagneticButton>
              <motion.button
                className="flex items-center gap-1.5 glass-chip text-white rounded-full px-3.5 py-1.5 text-sm font-medium font-body transition-all ml-1 relative overflow-hidden group hover:brightness-110"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.65 }}
                whileHover={{ scale: 1.06 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => scrollToId("#voyages")}
              >
                <motion.span
                  className="absolute inset-0 bg-white/20 rounded-full"
                  initial={{ scale: 0, x: "-50%", y: "-50%", left: "50%", top: "50%" }}
                  whileTap={{ scale: 3, opacity: 0 }}
                  transition={{ duration: 0.5 }}
                  style={{ position: "absolute", borderRadius: "50%" }}
                />
                Book a Voyage
                <motion.span
                  animate={{ rotate: [0, 15, -10, 0] }}
                  transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
                >
                  <ArrowUpRight className="h-4 w-4" />
                </motion.span>
              </motion.button>
            </MagneticButton>
          </motion.div>

          {/* Right side: Mobile hamburger */}
          <div className="flex items-center gap-2">
            {/* Mobile hamburger */}
            <motion.button
              className="md:hidden glass-chip rounded-full p-2.5"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
              whileHover={{ scale: 1.1, rotate: 5 }}
              whileTap={{ scale: 0.9 }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
            >
              <Menu className="h-5 w-5 text-white" />
            </motion.button>
          </div>
        </motion.div>
      </motion.nav>

      {/* Mobile Full-Screen Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              className="fixed inset-0 z-[80] bg-black/40"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
            />
            <motion.div
              className="fixed inset-0 z-[90] flex flex-col items-center justify-center"
              initial={{ opacity: 0, scale: 0.96, filter: "blur(8px)" }}
              animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
              exit={{ opacity: 0, scale: 0.96, filter: "blur(8px)" }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className=" mx-4 glass-surface rounded-3xl px-10 py-12 flex flex-col items-center gap-6 w-full max-w-sm relative">
                <motion.button
                  className="absolute top-5 right-5 glass-chip rounded-full p-2"
                  onClick={() => setMobileOpen(false)}
                  aria-label="Close menu"
                  whileHover={{ rotate: 90, scale: 1.1 }}
                  transition={{ duration: 0.2 }}
                >
                  <X className="h-4 w-4 text-white" />
                </motion.button>

                <motion.div
                  className="h-14 w-14 glass-chip rounded-full flex items-center justify-center mb-2"
                  initial={{ rotate: -180, scale: 0 }}
                  animate={{ rotate: 0, scale: 1 }}
                  transition={{ duration: 0.6, ease: "easeOut" }}
                >
                  <svg viewBox="0 0 48 48" fill="none" className="h-7 w-7">
                    <circle cx="24" cy="24" r="10" stroke="white" strokeWidth="1.5" />
                    <ellipse cx="24" cy="24" rx="22" ry="9" stroke="white" strokeWidth="1.5" />
                    <circle cx="24" cy="24" r="2.5" fill="white" />
                  </svg>
                </motion.div>

                <nav className="flex flex-col items-center gap-2 w-full" aria-label="Mobile navigation">
                  {navLinks.map((link, i) => (
                    <motion.button
                      key={link.href}
                      initial={{ opacity: 0, x: -30 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.05 * i + 0.15, type: "spring", stiffness: 300 }}
                      onClick={() => {
                        scrollToId(link.href);
                        setMobileOpen(false);
                      }}
                      className="w-full text-center py-3 text-xl font-heading italic text-white/90 hover:text-white transition-colors rounded-2xl hover:bg-white/10"
                      whileHover={{ x: 8, scale: 1.02 }}
                      whileTap={{ scale: 0.97 }}
                    >
                      {link.label}
                    </motion.button>
                  ))}
                </nav>

                <motion.button
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="flex items-center gap-2 glass-chip text-white rounded-full px-6 py-3 text-sm font-medium font-body w-full justify-center mt-2 hover:brightness-110"
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => {
                  scrollToId("#voyages");
                  setMobileOpen(false);
                }}
              >
                Book a Voyage
                  <ArrowUpRight className="h-4 w-4" />
                </motion.button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

export default SpaceNavbar;


