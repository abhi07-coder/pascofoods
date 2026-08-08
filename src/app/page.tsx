import Header from "@/components/Header";
import Hero from "@/components/Hero";
import ValueProps from "@/components/ValueProps";
import FactoryShopBar from "@/components/FactoryShopBar";
import Welcome from "@/components/Welcome";
import Pastes from "@/components/Pastes";
import Bundles from "@/components/Bundles";
import Story from "@/components/Story";
import JarPanel from "@/components/JarPanel";
import DeliveryBar from "@/components/DeliveryBar";
import Recipes from "@/components/Recipes";
import Defra from "@/components/Defra";
import Testimonials from "@/components/Testimonials";
import Brands from "@/components/Brands";
import MailingList from "@/components/MailingList";
import Footer from "@/components/Footer";

export default function HomePage() {
  return (
    <>
      <Header />
      <main id="main">
        <Hero />
        <ValueProps />
        <FactoryShopBar />
        <Welcome />
        <Pastes />
        <Bundles />
        <Story />
        <JarPanel />
        <DeliveryBar />
        <Recipes />
        <Defra />
        <Testimonials />
        <Brands />
        <MailingList />
      </main>
      <Footer />
    </>
  );
}
