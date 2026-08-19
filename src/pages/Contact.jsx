import { motion } from 'framer-motion'
import { Phone, Mail, MapPin } from 'lucide-react'

export default function Contact() {
  return (
    <div className="min-h-screen bg-stone-50">
      <div className="container-max px-4 sm:px-6 lg:px-8 py-24">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-2xl mx-auto"
        >
          <h1 className="display-serif text-4xl text-stone-800 text-center">Contact Us</h1>
          <p className="mt-3 text-stone-500 text-center">Get in touch with us for orders, inquiries, or farm visits.</p>

          <div className="mt-12 grid sm:grid-cols-3 gap-6">
            <div className="bg-white rounded-2xl p-6 text-center border border-stone-100">
              <Phone className="w-6 h-6 text-agri-600 mx-auto" />
              <h3 className="mt-3 font-semibold text-stone-800">Phone</h3>
              <p className="mt-1 text-sm text-stone-500">+234 800 FARM (3276)</p>
            </div>
            <div className="bg-white rounded-2xl p-6 text-center border border-stone-100">
              <Mail className="w-6 h-6 text-agri-600 mx-auto" />
              <h3 className="mt-3 font-semibold text-stone-800">Email</h3>
              <p className="mt-1 text-sm text-stone-500">hello@agribusiness.com</p>
            </div>
            <div className="bg-white rounded-2xl p-6 text-center border border-stone-100">
              <MapPin className="w-6 h-6 text-agri-600 mx-auto" />
              <h3 className="mt-3 font-semibold text-stone-800">Address</h3>
              <p className="mt-1 text-sm text-stone-500">123 Farm Road, Abuja, Nigeria</p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
