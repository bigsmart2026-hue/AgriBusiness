import { Link } from 'react-router-dom'
import { Trees, MapPin, Phone, Mail, Facebook, Instagram, Twitter } from 'lucide-react'

const linkGroups = [
  {
    title: 'Shop',
    links: [
      { label: 'Live Chicken', href: '/shop?cat=live-chicken' },
      { label: 'Live Turkey', href: '/shop?cat=live-turkey' },
      { label: 'Live Catfish', href: '/shop?cat=live-catfish' },
      { label: 'Dogs', href: '/shop?cat=dogs' },
      { label: 'Chicken Eggs', href: '/shop?cat=eggs' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'About Us', href: '/about' },
      { label: 'Farm Gallery', href: '/gallery' },
      { label: 'Contact Us', href: '/contact' },
      { label: 'My Orders', href: '/my-orders' },
      { label: 'Order Tracking', href: '/order-tracking' },
    ],
  },
]

export default function Footer() {
  return (
    <footer className="bg-pine-950 text-pine-100/70 mt-auto">
      <div className="container-max px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <Link to="/" className="flex items-center gap-2">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-harvest-400 to-harvest-500 flex items-center justify-center">
                <Trees className="w-4.5 h-4.5 text-harvest-ink" />
              </div>
              <span className="font-display text-lg font-semibold text-white">AgriBusiness</span>
            </Link>
            <p className="text-sm mt-3 leading-relaxed">
              Fresh from the farm to your doorstep. Poultry, fish, eggs and more — raised with care, delivered with trust.
            </p>
            <div className="flex gap-2 mt-4">
              {[Facebook, Instagram, Twitter].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  aria-label="Social link"
                  className="w-9 h-9 rounded-xl bg-white/5 hover:bg-harvest-500 hover:text-harvest-ink flex items-center justify-center transition-colors"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {linkGroups.map((group) => (
            <div key={group.title}>
              <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-3">{group.title}</h3>
              <ul className="space-y-2">
                {group.links.map((l) => (
                  <li key={l.label}>
                    <Link to={l.href} className="text-sm hover:text-harvest-300 transition-colors">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div>
            <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-3">Contact</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 mt-0.5 text-harvest-400 shrink-0" />
                <span>Our farm, Nigeria</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-harvest-400 shrink-0" />
                <span>+234 800 000 0000</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-harvest-400 shrink-0" />
                <span>hello@agribusiness.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 mt-10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs">© {new Date().getFullYear()} AgriBusiness. All rights reserved.</p>
          <p className="text-xs text-pine-100/50">Fresh from the farm, straight to you.</p>
        </div>
      </div>
    </footer>
  )
}