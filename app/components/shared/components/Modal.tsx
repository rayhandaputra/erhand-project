import { ReactNode } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X } from "lucide-react";
import { Button } from "./Button";

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  children: ReactNode;
  footer?: ReactNode;
  blur?: boolean;
}

export function Modal({ isOpen, onClose, title, children, footer, blur = true }: ModalProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-70 flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className={`absolute inset-0 bg-zinc-950/20 ${blur ? "backdrop-blur-sm" : ""}`}
          />
          
          <motion.div
            initial={{ scale: 0.95, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0, y: 20 }}
            className="relative bg-background dark:bg-zinc-900 w-full max-w-lg rounded-[24px] shadow-2xl overflow-hidden border border-border transition-colors duration-300"
          >
            {title && (
              <div className="flex items-center justify-between px-6 py-4 border-b border-border">
                <h3 className="text-lg font-bold text-foreground">{title}</h3>
                <Button variant="ghost" size="icon" onClick={onClose} className="rounded-full">
                  <X className="w-5 h-5" />
                </Button>
              </div>
            )}
            
            {!title && (
              <Button 
                variant="ghost" 
                size="icon" 
                onClick={onClose} 
                className="absolute top-4 right-4 z-10 rounded-full"
              >
                <X className="w-4 h-4" />
              </Button>
            )}

            <div className="p-6">
              {children}
            </div>

            {footer && (
              <div className="px-6 py-4 bg-zinc-50 dark:bg-zinc-800/50 border-t border-border flex items-center justify-end gap-3 transition-colors duration-300">
                {footer}
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
