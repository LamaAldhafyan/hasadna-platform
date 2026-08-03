import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
import heroImg from "./assets/hero.png";
import "./App.css";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Footer from "./components/Footer";
import CategorySection from "./sections/CategorySection";
import FeaturedProducts from "./components/FeaturedProducts";
import BenefitsSection from "./sections/BenefitsSection";
function App() {
  const [cartCount, setCartCount] = useState(0);
  return (
    <>
     <Navbar cartCount={cartCount} />
      <Hero />
      <CategorySection/>
 <FeaturedProducts
   cartCount={cartCount}
  setCartCount={setCartCount} />
 <BenefitsSection />
<Footer /> 
    </>
  );
}

export default App;
