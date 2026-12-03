import DirectionIcon from "../components/ui/DirectionIcon";
// CARZONE_HOME_VISUALS_V1
import "../styles/home-visuals.css";
import ToolCards from "../components/simulators/ToolCards";
import DecisionSupport from "../components/guidance/DecisionSupport";
import { services } from "../data/services";
import { Link } from "react-router";
import Seo from "../components/ui/Seo";
import Hero from "../components/sections/Hero";
import AboutIntro from "../components/sections/AboutIntro";
import FeaturedVehicles from "../components/sections/FeaturedVehicles";
import ProductsSection from "../components/commerce/ProductsSection";
export default function HomePage() {
  return (
    <div className="cz-home-page">
      <Seo
        title="Ana Sayfa"
        description="Carzone Luxury Garage: multimedya, ambiyans, PPF kaplama, cam filmi, facelift ve paket dönüşümü."
      />
      <Hero />
      <AboutIntro homeVisual />
      <FeaturedVehicles />
      <ProductsSection />
      <div className="container cz-home-service-shortcuts">
        <nav className="cz-service-links" aria-label="Tüm hizmetler">
          {services.map((service) => (
            <Link key={service.id} to={"/hizmetler/" + service.id}>
              {service.name} <DirectionIcon direction="right" />
            </Link>
          ))}
        </nav>
      </div>
      <ToolCards />
      <DecisionSupport />
    </div>
  );
}
