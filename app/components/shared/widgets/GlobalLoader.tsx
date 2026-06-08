import { useUIStore } from "../store/ui";
import { Loader2 } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export function GlobalLoader() {
  const isLoading = useUIStore((state) => state.isLoading);

  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] bg-white/80 backdrop-blur-sm flex items-center justify-center"
        >
          <div className="flex flex-col items-center gap-4">
            <Loader2 className="w-10 h-10 text-pink-500 animate-spin" />
            <p className="text-sm font-bold text-zinc-400 uppercase tracking-widest">Processing...</p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
