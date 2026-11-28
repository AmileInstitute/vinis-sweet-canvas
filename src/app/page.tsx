import { Collection } from "@/components/Collection";
import { Contact } from "@/components/Contact";
import { Faq } from "@/components/Faq";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Marquee } from "@/components/Marquee";
import { Promo } from "@/components/Promo";
import { Story } from "@/components/Story";
import { TabBar } from "@/components/TabBar";
import { OrderProvider } from "@/components/order/OrderContext";

export default function Home() {
  return (
    <OrderProvider>
      <Header />
      <main>
        <Hero />
        <Marquee />
        <Promo />
        <Collection />
        <Story />
        <Contact />
        <Faq />
      </main>
      <Footer />
      <TabBar />
    </OrderProvider>
  );
}
