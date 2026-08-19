import { motion } from 'framer-motion'

export default function PageLoader() {
  return (
    <div className="flex items-center justify-center min-h-screen bg-surface">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        className="text-center"
      >
        <div className="relative w-12 h-12 mx-auto">
          <div className="absolute inset-0 rounded-full border-2 border-agri-200" />
          <div className="absolute inset-0 rounded-full border-2 border-agri-500 border-t-transparent animate-spin" />
        </div>
        <p className="display-serif text-lg text-agri-700 mt-4">AgriBridge Hub</p>
        <p className="text-xs text-stone-400 mt-1 tracking-wide">Loading...</p>
      </motion.div>
    </div>
  )
}