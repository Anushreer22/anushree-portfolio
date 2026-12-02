import { motion } from 'motion/react';
import { ArrowRight, Cpu } from 'lucide-react';

export default function ArchitectureDiagram({ architecture, reducedMotion }) {
  if (!architecture || !architecture.steps?.length) return null;

  return (
    <div className="rounded-xl bg-[#090D12] border border-[#26332F] p-5 sm:p-6 space-y-5 overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#26332F] pb-3">
        <span className="font-mono text-xs text-[#5CE0AD] flex items-center gap-2">
          <Cpu size={14} /> SYSTEM ARCHITECTURE
        </span>
        <span className="font-mono text-[11px] text-[#6E7E78]">{architecture.subtitle}</span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-5 gap-3 items-stretch">
        {architecture.steps.map((step, index) => (
          <div key={step.id} className="relative flex flex-col md:flex-row items-stretch gap-2">
            <motion.div
              initial={reducedMotion ? false : { opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: reducedMotion ? 0.05 : 0.35,
                delay: reducedMotion ? 0 : index * 0.08,
              }}
              className="flex-1 rounded-lg bg-[#111923] border border-[#26332F] hover:border-[#16A078] p-3.5 flex flex-col justify-between transition-colors"
            >
              <div>
                <div className="font-mono text-[10px] text-[#5CE0AD] mb-1">
                  STAGE 0{index + 1}
                </div>
                <div className="font-heading text-xs sm:text-sm font-semibold text-[#F2F5F4] leading-snug">
                  {step.label}
                </div>
              </div>
              <p className="text-[11px] text-[#A6B6B0] mt-2 leading-relaxed">{step.role}</p>
            </motion.div>

            {index < architecture.steps.length - 1 && (
              <div className="hidden md:flex items-center justify-center text-[#16A078] shrink-0">
                <ArrowRight size={15} />
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
