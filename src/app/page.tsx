import Hero from "@/components/shared/Hero";
import Numbers from "@/components/shared/Numbers";
import Abot from "@/components/shared/Abot";
import Navbar from "@/components/shared/Navbar";
import Services from "@/components/shared/Services";
import Contact from "@/components/shared/Contact";
import QA from "@/components/shared/QA";
import Footer from "@/components/shared/Footer";

export default function Home() {
  return (
    <div className='flex relative flex-col min-h-screen'>
      <div className='flex-grow'>
        <Navbar />
        <Hero />
        <Numbers />
        <Abot />
        <Services />
        <Contact />
        <QA />
      </div>
      <Footer />
    </div>
  );
}
