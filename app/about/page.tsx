'use client'
import { Button } from '@/components/ui/button'
import Image from 'next/image'
import { useRef } from 'react'
import {motion} from 'framer-motion'
import dynamic from 'next/dynamic'
import Link from 'next/link'

const Footer = dynamic(() => import('@/_components/Footer'), {
  loading: () => <div className="h-32 bg-gray-100 animate-pulse" />
})
const About = () => {

  const scrollRef = useRef(null)

  return (
    <>
    <div className='py-36'>
       <div className="animate-fade-in-up" id='about'>
          <h2 className="text-center text-3xl md:text-5xl lg:text-6xl font-extrabold text-foreground dark:text-white mb-6 leading-tight">
              About US 
         </h2>
          <div className="w-24 h-1 bg-linear-to-r from-orange-500 to-red-600 dark:from-cyan-500 dark:to-green-600 mx-auto mb-8 rounded-full"></div>
         
        </div>
    <div ref={scrollRef} className="grid grid-cols-1 md:grid-cols-3 gap-4 py-4 px-7 md:px-32 wow slideInLeft ">
      <motion.div 
      initial={{opacity:0,y:50}}
      whileInView={{opacity:1,y:0}}
      transition={{duration:.8}}
       className="bg-orange-500 text-white p-4 pb-40 col-span-3 md:col-span-1 rounded-3xl flex flex-col  gap-3 relative">
        <h2 className="text-lg font-bold">Free-Spirited Fashion</h2>
        <p>Get Street Style Savvy with our edgy<br/> and trendy clothing.</p>
        <Link href="/categories/clothes"><Button variant='destructive' className='w-[40%] relative z-2 bg-orange-50 text-orange-500 dark:text-orange-500 cursor-pointer'>SHOP NOW</Button></Link>
<div className='w-full pt-32'>      
    <Image src="https://kitpapa.net/glamz/wp-content/uploads/2025/09/image-110.webp" width={300} height={200} alt='' className="absolute bottom-0 right-0"/>
</div>
      </motion.div>

      <div className="col-span-3 md:col-span-2 flex flex-col gap-4 ">
        <motion.div 
         initial={{opacity:0,y:50}}
      whileInView={{opacity:1,y:0}}
      transition={{duration:.8}}
        className="bg-green-300 p-4 flex-1 rounded-3xl relative">
          <h3 className="text-md font-semibold">Elegant Furniture</h3>
          <p className='py-3'>Upgrade your home with our <br/> innovative furniture designs.</p>
          <div className='w-full pt-32'>      
    <Image src="https://kitpapa.net/couchly/wp-content/uploads/2024/07/Elegant-Furniture.png" width={300} height={200} alt='' className="absolute bottom-0 right-0"/>
</div>
     <Link href="/categories/furniture"><Button variant='destructive' className='relative z-2 bg-green-50 text-green-400 dark:text-green-400 cursor-pointer'> EXPLORE NOW</Button></Link>
        </motion.div>
        <motion.div 
        initial={{opacity:0,y:50}}
        whileInView={{opacity:1,y:0}}
        transition={{duration:.8}}
        className="bg-green-400 p-4 flex-1 rounded-3xl relative">
          <h3 className="text-md font-semibold">Unleash the Power of Sound</h3>
          <p className='py-3'>Shop premium gadgets and smartphones at <br/>Telemobile Electronics. Find the newest models.</p>
     <div className='w-full pt-32'>      
    <Image src="https://kitpapa.net/audibee/wp-content/uploads/2024/10/Hero-Main-Image.png" width={200} height={150} alt='' className="absolute bottom-0 right-0"/>
</div>
    <Link href="/categories/electronics"><Button variant='destructive' className='relative z-2 bg-green-50 text-green-400 dark:text-green-400 cursor-pointer'> EXPLORE NOW</Button></Link>

        </motion.div>
      </div>     
    </div>
    </div>
    <Footer/>
    </>
  )
}

export default About
