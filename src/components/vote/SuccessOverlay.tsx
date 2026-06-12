import { AnimatePresence, motion } from 'framer-motion'

interface SuccessOverlayProps {
  visible: boolean
}

export function SuccessOverlay({ visible }: SuccessOverlayProps) {
  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
          className="fixed inset-0 z-[100] bg-background/90 backdrop-blur-xl flex flex-col items-center justify-center"
        >
          <span className="material-symbols-outlined text-primary text-6xl mb-6 pulse-dot filled-icon">
            check_circle
          </span>
          <h2 className="font-headline-lg text-headline-lg text-white font-bold text-center mb-2 drop-shadow-lg">
            Codkaaga waa la diiwaan geliyey!
          </h2>
          <p className="font-body-lg text-body-lg text-primary">
            Your vote has been securely recorded.
          </p>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
