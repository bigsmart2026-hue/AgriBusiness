import { motion } from 'framer-motion'
import { Camera } from 'lucide-react'

export default function Gallery() {
  return (
    <div className="min-h-screen bg-stone-50">
      <div className="container-max px-4 sm:px-6 lg:px-8 py-24">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <Camera className="w-12 h-12 text-agri-600 mx-auto" />
          <h1 className="display-serif text-4xl text-stone-800">Farm Gallery</h1>
          <p className="mt-3 text-stone-500 max-w-lg mx-auto">
            Explore our farm through photos — see our poultry pens, catfish ponds, turkey runs, and more.
          </p>
        </motion.div>
      </div>
    </div>
  )
}
