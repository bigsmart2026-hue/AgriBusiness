import { Truck, Heart, Headphones, CalendarDays, PawPrint, Smile, Star, Flower2 } from 'lucide-react'

export const navLinks = [
  { label: 'Home', href: '/' },
  { label: 'Shop', href: '/shop' },
  { label: 'Live Chicken', href: '/shop?cat=live-chicken' },
  { label: 'Live Turkey', href: '/shop?cat=live-turkey' },
  { label: 'Live Catfish', href: '/shop?cat=live-catfish' },
  { label: 'Dogs', href: '/shop?cat=dogs' },
  { label: 'Chicken Eggs', href: '/shop?cat=eggs' },
  { label: 'About Us', href: '/about' },
  { label: 'Farm Gallery', href: '/gallery' },
  { label: 'Contact Us', href: '/contact' },
]

export const hero = {
  headline: 'Fresh from the Farm. Trusted by You.',
  subtext:
    'Quality live chicken, turkey, catfish, dogs, and farm-fresh eggs delivered with care.',
  primaryBtn: { label: 'Shop Products', href: '/shop' },
  secondaryBtn: { label: 'Explore Our Farm', href: '/about' },
}

export const categories = [
  { title: 'Live Chicken', image: '/images/products/chicken.jpg', description: 'Broilers, layers, hens & cocks', href: '/shop?cat=live-chicken' },
  { title: 'Live Turkey', image: '/images/products/turkey.jpg', description: 'Healthy turkey birds', href: '/shop?cat=live-turkey' },
  { title: 'Live Catfish', image: '/images/products/catfish.jpg', description: 'Farm-raised live catfish', href: '/shop?cat=live-catfish' },
  { title: 'Dogs', image: '/images/products/dogs.jpg', description: 'Puppies & adult dogs', href: '/shop?cat=dogs' },
  { title: 'Chicken Eggs', image: '/images/products/eggs.jpg', description: 'Farm-fresh eggs by crate', href: '/shop?cat=eggs' },
]

export const featuredProducts = [
  { id: 1, name: 'Broiler Chicken (Live)', price: '₦3,500', image: '/images/products/broilers.jpg', badge: 'Popular' },
  { id: 14, name: 'Live Catfish (Table Size)', price: '₦1,500', image: '/images/products/catfish.jpg', badge: 'Best Seller' },
  { id: 20, name: 'Live Turkey (Adult)', price: '₦12,000', image: '/images/products/turkey.jpg', badge: 'New' },
  { id: 4, name: 'Crate of Eggs (30 pcs)', price: '₦1,800', image: '/images/products/eggs.jpg', badge: 'Organic' },
]

export const whyChooseUs = [
  { title: 'Farm-Fresh Quality', description: 'Straight from our farm to your table. No middlemen.', icon: Flower2 },
  { title: 'Ethically Raised', description: 'Humane practices & natural feed for healthier animals.', icon: Heart },
  { title: 'Reliable Delivery', description: 'Fast, scheduled delivery across the region.', icon: Truck },
  { title: 'Expert Support', description: 'Veterinary advice & farming tips from our team.', icon: Headphones },
]

export const aboutFarm = {
  title: 'Our Story',
  paragraphs: [
    'AgriBusiness began with a simple mission — to bring fresh, quality farm products directly to our community. What started as a small poultry farm has grown into a trusted agricultural enterprise spanning live poultry, catfish, turkey, dogs, and eggs.',
    'We believe in sustainable farming practices that respect the land and animals. Every product you receive from us meets the highest standards of quality and care.',
  ],
  image: '/images/farm/about-farm.jpg',
}

export const statistics = [
  { value: '10+', label: 'Years of Experience', icon: CalendarDays },
  { value: '5,000+', label: 'Animals Raised', icon: PawPrint },
  { value: '1,000+', label: 'Happy Customers', icon: Smile },
  { value: '98%', label: 'Customer Satisfaction', icon: Star },
]

export const howItWorks = [
  { step: 1, title: 'Browse & Select', description: 'Choose from our wide range of farm products.' },
  { step: 2, title: 'Place Your Order', description: 'Order online or call us directly.' },
  { step: 3, title: 'We Prepare Fresh', description: 'We harvest & prepare your order fresh.' },
  { step: 4, title: 'Doorstep Delivery', description: 'Get it delivered to your location on time.' },
]

export const testimonials = [
  { id: 1, name: 'Chioma O.', role: 'Restaurant Owner', text: 'The freshest chicken I have ever cooked with. My customers notice the difference!', rating: 5 },
  { id: 2, name: 'Emeka N.', role: 'Home Baker', text: 'Their organic eggs are incredible. Consistent quality every single time.', rating: 5 },
  { id: 3, name: 'Aisha B.', role: 'Pet Owner', text: 'Bought a puppy from them. Healthy, vaccinated, and full of life. Highly recommend.', rating: 5 },
  { id: 4, name: 'Tunde K.', role: 'Grocer', text: 'Reliable bulk supply of catfish. Never had a missed delivery in two years.', rating: 4 },
]

export const latestUpdates = [
  { id: 1, title: 'New Turkey Barn Completed', excerpt: 'We have expanded our turkey rearing capacity with a brand new state-of-the-art barn.', date: 'March 15, 2026', image: '/images/farm/blog-turkey.jpg' },
  { id: 2, title: 'Organic Vegetable Season Begins', excerpt: 'Our dry-season farming is in full swing — expect fresh tomatoes, peppers, and greens.', date: 'February 28, 2026', image: '/images/farm/blog-veggies.jpg' },
  { id: 3, title: 'Customer Appreciation Day 2026', excerpt: 'We celebrated our amazing customers with discounts, farm tours, and free products.', date: 'January 20, 2026', image: '/images/farm/blog-event.jpg' },
]

export const newsletter = {
  title: 'Stay Connected with the Farm',
  description: 'Get updates on new products, farm stories, and exclusive offers delivered to your inbox.',
}

export const contactCTA = {
  title: 'Ready to Experience Farm-Fresh Goodness?',
  description: 'Place your order today or visit our farm for a tour.',
  btnLabel: 'Get in Touch',
  btnHref: '/contact',
}

export const footer = {
  tagline: 'Bringing the farm to your table — fresh, ethical, and trusted.',
  quickLinks: [
    { label: 'Shop All Products', href: '/shop' },
    { label: 'About Us', href: '/about' },
    { label: 'Farm Gallery', href: '/gallery' },
    { label: 'My Orders', href: '/my-orders' },
    { label: 'Contact Us', href: '/contact' },
  ],
  contact: {
    phone: '+234 800 FARM (3276)',
    email: 'hello@agribusiness.com',
    address: '123 Farm Road, Abuja, Nigeria',
  },
  socials: [
    { label: 'Facebook', href: '#', icon: 'facebook' },
    { label: 'Instagram', href: '#', icon: 'instagram' },
    { label: 'Twitter', href: '#', icon: 'twitter' },
    { label: 'YouTube', href: '#', icon: 'youtube' },
  ],
}
