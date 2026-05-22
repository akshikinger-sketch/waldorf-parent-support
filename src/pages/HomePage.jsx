import Header from '../components/Header'
import HeroSection from '../components/HeroSection'
import FeatureCards from '../components/FeatureCards'
import Footer from '../components/Footer'

export default function HomePage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-grow">
        <HeroSection />
        <FeatureCards />
      </main>
      <Footer />
    </div>
  )
}
