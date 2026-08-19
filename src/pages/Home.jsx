import Hero from '../components/Hero'
import ProductCategories from '../components/ProductCategories'
import FeaturedProducts from '../components/FeaturedProducts'
import WhyChooseUs from '../components/WhyChooseUs'
import FarmStatistics from '../components/FarmStatistics'
import HowItWorks from '../components/HowItWorks'
import Testimonials from '../components/Testimonials'
import AboutFarm from '../components/AboutFarm'
import LatestUpdates from '../components/LatestUpdates'
import Newsletter from '../components/Newsletter'
import ContactCTA from '../components/ContactCTA'

export default function Home() {
  return (
    <>
      <Hero />
      <ProductCategories />
      <FeaturedProducts />
      <WhyChooseUs />
      <FarmStatistics />
      <HowItWorks />
      <Testimonials />
      <AboutFarm />
      <LatestUpdates />
      <Newsletter />
      <ContactCTA />
    </>
  )
}