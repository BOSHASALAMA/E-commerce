'use client'
import Carousel from "@/components/ui/carousel";

const Hero = () => {

    const slideData = [
    {
      title: "Look Fashion",
      button: "Explore Component",
      src: "/hero1.jpg",
      href:"/categories/clothes"
    },
    {
      title: "Modern Items",
      button: "Explore Component",
      src: "/hero5.jpg",
      href:"/categories/electronics"

    },
    {
      title: "Elite Collection",
      button: "Explore Component",
      src: "/hero6.jpg",
      href:"/categories/furniture"

    },
   
  ];
 
  return (

  <div className="relative overflow-hidden w-full h-full py-22 transition-colors duration-300">
      <Carousel slides={slideData} />
    </div>
  )
}

export default Hero
