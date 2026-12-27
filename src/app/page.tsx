import Nav from "@/components/landing/Nav";
import Hero from "@/components/landing/Hero";
import Services from "@/components/landing/Services";
import Why from "@/components/landing/Why";
import Steps from "@/components/landing/Steps";
import Faq from "@/components/landing/Faq";
import Footer from "@/components/landing/Footer";

export default function Home() {
  return (
    <div className="landing-root grain min-h-screen bg-ivory text-espresso">
      <Nav />
      <main>
        <Hero />
        <Services />
        <Why />
        <Steps />
        <Faq />
      </main>
      <Footer />
    </div>
  );
}
