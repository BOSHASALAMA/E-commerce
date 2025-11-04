import Hero from "@/_components/Hero";
import Products from "@/_components/Products";
import Testimonials from "@/_components/Testimonials";
import Footer from "@/_components/Footer";
import About from "@/_components/About";
export default function Home() {
  return (
    <div className=" min-h-screen font-sans transition-colors duration-300">
   <Hero/>
   <About/>
   <Products/>
   <Testimonials/>
   <Footer/>
    </div>
  );
}
