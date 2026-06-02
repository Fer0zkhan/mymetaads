import { motion, AnimatePresence } from 'framer-motion'
import { Step1AdSpend } from './screens/Step1AdSpend'
import { Step2Analytics } from './screens/Step2Analytics'
import { Step3Strategy } from './screens/Step3Strategy'
import { Step4Revenue } from './screens/Step4Revenue'
import { Step5Scaling } from './screens/Step5Scaling'

const STEPS = [
  { title: 'Your Ads Go Here', desc: 'Every dollar you spend enters our system.', Screen: Step1AdSpend },
  { title: 'We Analyze & Optimize', desc: 'Data-driven decisions in real-time.', Screen: Step2Analytics },
  { title: 'Research → Strategy → Launch', desc: 'Our 5-step system refines every campaign.', Screen: Step3Strategy },
  { title: 'Leads & Revenue Pour Out', desc: 'High-intent leads at a fraction of the cost.', Screen: Step4Revenue },
  { title: 'Predictable, Scalable Growth', desc: 'Systems that scale without breaking ROAS.', Screen: Step5Scaling },
]

interface PhoneScreenProps {
  currentStep: number
}

const screenVariants = {
  initial: { opacity: 0, scale: 0.92, y: 30 },
  animate: { opacity: 1, scale: 1, y: 0, transition: { duration: 0.45, ease: [0.25, 0.1, 0.25, 1] as [number, number, number, number] } },
  exit: { opacity: 0, scale: 0.95, y: -20, transition: { duration: 0.3, ease: [0.25, 0.1, 0.25, 1] as [number, number, number, number] } },
}

export function PhoneScreen({ currentStep }: PhoneScreenProps) {
  const step = STEPS[currentStep]

  return (
    <div className="flex flex-col h-full">
      <div className="flex-1 relative overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentStep}
            className="absolute inset-0 flex items-center justify-center p-4"
            variants={screenVariants}
            initial="initial"
            animate="animate"
            exit="exit"
          >
            <step.Screen />
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="px-5 pb-3 pt-1">
        <AnimatePresence mode="wait">
          <motion.div
            key={`text-${currentStep}`}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.3 }}
          >
            <p className="text-[9px] text-accent font-medium tracking-wider uppercase mb-0.5">
              Step {currentStep + 1} / 5
            </p>
            <p className="text-[10px] text-white/40 leading-tight">
              {step.desc}
            </p>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  )
}
