import Navbar from "./components/navbar/Navbar"
import HeroSection from "./components/hero/HeroSection"
import CuratedMenu from "./components/curatedMenu/CuratedMenu"
import WhyUs from "./components/whyUs/WhyUs"
import Reviews from "./components/reviews/Review"
import Blogs from "./components/blogs/Blogs"
import OrderHome from "./components/order/OrderHome"
import Footer from "./components/footer/Footer"

function App() {
  return (
    <>
      <Navbar />
      <HeroSection />
      <CuratedMenu />
      <WhyUs />
      <Reviews />
      <Blogs />
      <OrderHome />
      <Footer />
    </>
  )
}

export default App
