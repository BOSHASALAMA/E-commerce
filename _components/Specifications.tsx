'use client'
import { ClockFading, Headset, Send } from 'lucide-react'
import {motion} from 'framer-motion'

const Specifications = () => {
  return (
    <div className='text-center py-16 px-4' id='specifications'>
      <div className='animate-fade-in-up'>
     <motion.h2 
      initial={{opacity:0,y:50}}
      whileInView={{opacity:1,y:0}}
      transition={{duration:.8}}
      className="text-xl md:text-3xl lg:text-4xl font-extrabold text-foreground dark:text-white mb-6 leading-tight">
        Our Specifications
     </motion.h2>
        <div className="w-24 h-1 bg-linear-to-r from-orange-500 to-red-600 dark:from-cyan-500 dark:to-purple-700 mx-auto mb-8 rounded-full"></div>
          <p className='text-muted-foreground text-sm md:text-lg max-w-3xl mx-auto leading-relaxed'>We offer top-tier service and convenience to ensure your shopping experience is smooth, secure and completely hassle-free.</p>
      </div>
      <div className='grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-6 md:px-36 px-10 py-12'>
       <motion.div 
        initial={{opacity:0,y:50}}
        whileInView={{opacity:1,y:0}}
        transition={{duration:.8}}
        className='col-span-1 flex flex-col gap-5 justify-center items-center relative bg-orange-50 rounded-md py-3'>
<div className='w-10 h-10 rounded-md bg-orange-400 flex justify-center items-center absolute -top-6'>
<Send className='text-white'/>
</div>
<div className='py-9 px-6'>
<h3 className='text-sm font-semibold mb-4 text-black'>Free Shipping</h3>
<p className='text-xs text-neutral-600'>Enjoy fast, free delivery on every order no conditions, just reliable doorstep.</p>
</div>
       </motion.div>
       <motion.div 
        initial={{opacity:0,y:50}}
        whileInView={{opacity:1,y:0}}
        transition={{duration:.8}}
        className='col-span-1 flex flex-col gap-5 justify-center items-center relative bg-blue-50 rounded-md py-3'>
<div className='w-10 h-10 rounded-md bg-blue-400 flex justify-center items-center absolute -top-6'>
<ClockFading className='text-white'/>
</div>
<div className='my-4'>
<h3 className='text-sm font-semibold mb-4 text-black'>7 Days easy Return</h3>
<p className='text-xs px-3 text-neutral-600'>Change your mind? No worries. Return any item within 7 days.</p>
</div>
       </motion.div>
       <motion.div 
        initial={{opacity:0,y:50}}
        whileInView={{opacity:1,y:0}}
        transition={{duration:.8}}
        className='col-span-1 flex flex-col gap-5 justify-center items-center relative bg-green-50 rounded-md py-3'>
<div className='w-10 h-10 rounded-md bg-green-400 flex justify-center items-center absolute -top-6'>
<Headset className='text-white'/>
</div>
<div className='my-4'>
<h3 className='text-sm font-semibold mb-4 text-black'>24/7 Customer Support</h3>
<p className='text-xs px-3 text-neutral-600'>We're here for you. Get expert help with our customer support.</p>
</div>
       </motion.div>
      </div>
    </div>
  )
}

export default Specifications
