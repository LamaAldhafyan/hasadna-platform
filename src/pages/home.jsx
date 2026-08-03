import Hero from "../components/Hero";
import CategorySection from "../sections/CategorySection";
import FeaturedProducts from "../components/FeaturedProducts";
import BenefitsSection from "../sections/BenefitsSection";

function Home({ cartCount, setCartCount }) {
  return (
    <>
      <Hero />
      <CategorySection />
      <FeaturedProducts
        cartCount={cartCount}
        setCartCount={setCartCount}
      />
      <BenefitsSection />
    </>
  );
}

export default Home;