import dynamic from 'next/dynamic';

const Hero = dynamic(() => import("@/_components/Hero"), {
  loading: () => <div className="min-h-screen bg-gray-100 animate-pulse" />
});
const Products = dynamic(() => import("@/_components/Products"), {
  loading: () => <div className="h-96 bg-gray-100 animate-pulse" />
});
const Footer = dynamic(() => import("@/_components/Footer"), {
  loading: () => <div className="h-32 bg-gray-100 animate-pulse" />
});
const AllCatProducts = dynamic(() => import("@/_components/AllCatProducts"), {
  loading: () => <div className="h-96 bg-gray-100 animate-pulse" />
});

export default function Home() {
  return (
    <div className=" min-h-screen font-sans transition-colors duration-300">
   <Hero/>
   <AllCatProducts/>
   <Products/>
   <Footer/>
    </div>
  );
}
