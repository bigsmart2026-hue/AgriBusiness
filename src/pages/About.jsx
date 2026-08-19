import { motion } from 'framer-motion'
import { Leaf } from 'lucide-react'

export default function About() {
  return (
    <div className="min-h-screen bg-stone-50">
      <div className="container-max px-4 sm:px-6 lg:px-8 py-24">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl mx-auto text-center"
        >
          <div className="w-16 h-16 rounded-2xl bg-agri-100 flex items-center justify-center mx-auto mb-6">
            <Leaf className="w-8 h-8 text-agri-600" />
          </div>
          <h1 className="display-serif text-4xl text-stone-800">About Us</h1>
          <p className="mt-4 text-lg text-stone-500 leading-relaxed">
            AgriBusiness began with a simple mission — to bring fresh, quality farm products directly to our community.
            We specialize in live chicken, turkey, catfish, dogs, and farm-fresh eggs, delivered with care.
          </p>
          <p className="mt-4 text-stone-500 leading-relaxed">
            We believe in sustainable farming practices that respect the land and animals.
            Every product you receive from us meets the highest standards of quality and care.
          </p>
        </motion.div>
      </div>
    </div>
  )
}
