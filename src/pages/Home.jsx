import Header from '../components/Header.jsx'
import Hero from '../components/Hero.jsx'
import Credibility from '../components/Credibility.jsx'
import ProductSection from '../components/ProductSection.jsx'
import Releases from '../components/Releases.jsx'
import Newsletter from '../components/Newsletter.jsx'
import Footer from '../components/Footer.jsx'

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Credibility />
        <ProductSection />
        <Releases />
        <Newsletter />
      </main>
      <Footer />
    </>
  )
}
