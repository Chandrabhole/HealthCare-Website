import { useEffect, useState } from "react";
import { ArrowUp, MessageCircle, X, Send } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";

export function BackToTop() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 400);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.button
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.8 }}
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          aria-label="Back to top"
          className="fixed bottom-24 right-6 z-40 grid place-items-center h-11 w-11 rounded-full bg-primary text-primary-foreground shadow-elegant hover:bg-primary/90"
        >
          <ArrowUp className="h-5 w-5" />
        </motion.button>
      )}
    </AnimatePresence>
  );
}

export function LiveChat() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button
        onClick={() => setOpen((v) => !v)}
        aria-label="Live chat"
        className="fixed bottom-6 right-6 z-40 grid place-items-center h-14 w-14 rounded-full bg-success text-success-foreground shadow-elegant hover:scale-105 transition-transform"
      >
        {open ? <X className="h-6 w-6" /> : <MessageCircle className="h-6 w-6" />}
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="fixed bottom-24 right-6 z-40 w-80 max-w-[calc(100vw-3rem)] rounded-2xl bg-card border border-border shadow-elegant overflow-hidden"
          >
            <div className="bg-primary text-primary-foreground p-4">
              <p className="font-semibold">MediStaff Support</p>
              <p className="text-xs opacity-90">Typically replies in a few minutes</p>
            </div>
            <div className="p-4 space-y-3 max-h-64 overflow-y-auto">
              <div className="bg-muted rounded-2xl rounded-tl-sm p-3 text-sm text-foreground max-w-[85%]">
                👋 Hi! How can we help you today?
              </div>
            </div>
            <form
              onSubmit={(e) => e.preventDefault()}
              className="border-t border-border p-2 flex gap-2"
            >
              <input
                className="flex-1 px-3 py-2 rounded-full bg-muted text-sm text-foreground placeholder:text-muted-foreground focus:outline-none"
                placeholder="Type a message…"
              />
              <button
                type="submit"
                aria-label="Send"
                className="grid place-items-center h-9 w-9 rounded-full bg-primary text-primary-foreground"
              >
                <Send className="h-4 w-4" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
