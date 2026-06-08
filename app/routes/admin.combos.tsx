import { AdminLayout } from "~/components/shared/layouts/AdminLayout";
import { Layers, ChevronRight, Box } from "lucide-react";
import { motion } from "motion/react";

export default function AdminCombos() {
  return (
    <AdminLayout>
      <div className="relative min-h-[calc(100vh-160px)] rounded-[2.5rem] overflow-hidden bg-foreground text-background p-12 flex flex-col items-center justify-center font-sans">
        {/* Content Container */}
        <div className="relative z-10 w-full max-w-2xl space-y-12">
          {/* Main Title Section */}
          <div className="flex flex-col gap-2">
            <div className="flex items-center gap-4">
              <div className="p-2.5 bg-primary rounded-xl shadow-lg shadow-primary/20">
                <Layers className="w-6 h-6 text-primary-foreground" />
              </div>
              <h1 className="text-4xl font-bold tracking-tight">Kombo AI</h1>
            </div>
            <p className="text-zinc-400 font-medium ml-14">Kombo model dengan fallback</p>
          </div>

          {/* Card Section Header */}
          <div className="space-y-1 ml-4 pt-4 border-l-2 border-zinc-800 pl-10">
            <h2 className="text-2xl font-bold tracking-tight">Kombo</h2>
            <p className="text-zinc-500 font-medium text-sm">Buat kombo model dengan dukungan fallback</p>
          </div>

          {/* Stacked Cards */}
          <div className="space-y-6">
            <ComboCard 
              name="google-ai-studio"
              tags={["[gemini/gemma-4-31b-it]", "[gemini/gemini-3-flash-preview]"]}
              delay={0.1}
            />
            <ComboCard 
              name="free-flash-super"
              tags={["[nvidia/minimaxai/minimax-m2.7]", "[gemini/gemma-4-31b-it]"]}
              delay={0.2}
            />
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}

function ComboCard({ name, tags, delay }: { name: string, tags: string[], delay: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.5, ease: "easeOut" }}
      whileHover={{ y: -4, scale: 1.01 }}
      className="group relative cursor-pointer"
    >
      <div className="absolute -inset-0.5 bg-gradient-to-r from-primary/0 to-primary/0 group-hover:from-primary/10 group-hover:to-zinc-500/10 rounded-2xl transition duration-500 blur" />
      <div className="relative h-28 bg-[#121212] border border-border/50 hover:border-border rounded-2xl p-6 flex items-center justify-between transition-colors shadow-2xl">
        <div className="flex items-center gap-5">
          {/* Icon Stack */}
          <div className="relative w-12 h-12 shrink-0">
             <div className="absolute inset-0 bg-zinc-800 rounded-full" />
             <div className="absolute inset-1 bg-zinc-900 rounded-full flex items-center justify-center p-2 ring-1 ring-zinc-700">
                <div className="w-full h-full bg-primary rounded-md flex items-center justify-center">
                  <Box className="w-4 h-4 text-primary-foreground" />
                </div>
             </div>
          </div>

          <div className="flex flex-col gap-2">
            <span className="text-lg font-mono font-bold tracking-tight text-white">{name}</span>
            <div className="flex gap-2">
              {tags.map((tag) => (
                <span key={tag} className="px-2.5 py-0.5 rounded-md bg-white/5 border border-white/5 text-[10px] font-mono text-zinc-500 font-medium">
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="w-10 h-10 rounded-full bg-white/5 border border-white/5 flex items-center justify-center group-hover:bg-white/10 group-hover:border-white/10 transition-all">
          <ChevronRight className="w-5 h-5 text-zinc-500 group-hover:text-white transition-colors" />
        </div>
      </div>
    </motion.div>
  );
}
