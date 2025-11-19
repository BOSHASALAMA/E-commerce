'use client'
import { ClockFading, Headset, Send } from 'lucide-react'
import {motion} from 'framer-motion'
import dynamic from 'next/dynamic'

const Footer = dynamic(() => import('@/_components/Footer'), {
  loading: () => <div className="h-32 bg-gray-100 animate-pulse" />
})

const Testimonials = () => {
        const cardsData = [
        {
            image: 'https://images.unsplash.com/photo-1633332755192-727a05c4013d?q=80&w=200',
            name: 'Briar Martin',
            handle: '@neilstellar',
            date: 'April 20, 2025'
        },
        {
            image: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=200',
            name: 'Avery Johnson',
            handle: '@averywrites',
            date: 'May 10, 2025'
        },
        {
            image: 'https://images.unsplash.com/photo-1527980965255-d3b416303d12?w=200&auto=format&fit=crop&q=60',
            name: 'Jordan Lee',
            handle: '@jordantalks',
            date: 'June 5, 2025'
        },
        {
            image: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=200&auto=format&fit=crop&q=60',
            name: 'Avery Johnson',
            handle: '@averywrites',
            date: 'May 10, 2025'
        },
    ];
       const CreateCard = ({ card }: { card: any }) => (
        <div className="p-4 rounded-lg mx-4 shadow hover:shadow-lg transition-all  w-72 shrink-0 bg-card  duration-300">
            <div className="flex gap-2">
                <img className="size-11 rounded-full" src={card.image} alt="User Image" />
                <div className="flex flex-col">
                    <div className="flex items-center gap-1">
                        <p className="text-foreground">{card.name}</p>
                        <svg className="mt-0.5" width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path fillRule="evenodd" clipRule="evenodd" d="M4.555.72a4 4 0 0 1-.297.24c-.179.12-.38.202-.59.244a4 4 0 0 1-.38.041c-.48.039-.721.058-.922.129a1.63 1.63 0 0 0-.992.992c-.071.2-.09.441-.129.922a4 4 0 0 1-.041.38 1.6 1.6 0 0 1-.245.59 3 3 0 0 1-.239.297c-.313.368-.47.551-.56.743-.213.444-.213.96 0 1.404.09.192.247.375.56.743.125.146.187.219.24.297.12.179.202.38.244.59.018.093.026.189.041.38.039.48.058.721.129.922.163.464.528.829.992.992.2.071.441.09.922.129.191.015.287.023.38.041.21.042.411.125.59.245.078.052.151.114.297.239.368.313.551.47.743.56.444.213.96.213 1.404 0 .192-.09.375-.247.743-.56.146-.125.219-.187.297-.24.179-.12.38-.202.59-.244a4 4 0 0 1 .38-.041c.48-.039.721-.058.922-.129.464-.163.829-.528.992-.992.071-.2.09-.441.129-.922a4 4 0 0 1 .041-.38c.042-.21.125-.411.245-.59.052-.078.114-.151.239-.297.313-.368.47-.551.56-.743.213-.444.213-.96 0-1.404-.09-.192-.247-.375-.56-.743a4 4 0 0 1-.24-.297 1.6 1.6 0 0 1-.244-.59 3 3 0 0 1-.041-.38c-.039-.48-.058-.721-.129-.922a1.63 1.63 0 0 0-.992-.992c-.2-.071-.441-.09-.922-.129a4 4 0 0 1-.38-.041 1.6 1.6 0 0 1-.59-.245A3 3 0 0 1 7.445.72C7.077.407 6.894.25 6.702.16a1.63 1.63 0 0 0-1.404 0c-.192.09-.375.247-.743.56m4.07 3.998a.488.488 0 0 0-.691-.69l-2.91 2.91-.958-.957a.488.488 0 0 0-.69.69l1.302 1.302c.19.191.5.191.69 0z" fill="#2196F3" />
                        </svg>
                    </div>
                    <span className="text-xs text-muted-foreground">{card.handle}</span>
                </div>
            </div>
            <p className="text-sm py-4 text-foreground">Radiant made undercutting all of our competitors an absolute
                breeze.</p>
            <div className="flex items-center justify-between text-muted-foreground text-xs">
                <div className="flex items-center gap-1">
                    <span>Posted on</span>
                    <a href="https://x.com" target="_blank" className="hover:text-sky-500">
                        <svg width="11" height="10" viewBox="0 0 11 10" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="m.027 0 4.247 5.516L0 10h.962l3.742-3.926L7.727 10H11L6.514 4.174 10.492 0H9.53L6.084 3.616 3.3 0zM1.44.688h1.504l6.64 8.624H8.082z" fill="currentColor" />
                        </svg>
                    </a>
                </div>
                <p>{card.date}</p>
            </div>
        </div>
        
    );

  return (
    <>
    <div className='text-center py-36 px-4' >
      <div className='animate-fade-in-up'>
     <h2 
      className="text-xl md:text-3xl lg:text-4xl font-extrabold text-foreground dark:text-white mb-6 leading-tight">
        Our Specifications
     </h2>
        <div className="w-24 h-1 bg-linear-to-r from-orange-500 to-red-600 dark:from-cyan-500 dark:to-purple-700 mx-auto mb-8 rounded-full"></div>
          <p className='text-muted-foreground text-sm md:text-lg max-w-3xl mx-auto leading-relaxed'>We offer top-tier service and convenience to ensure your shopping experience is smooth, secure and completely hassle-free.</p>
      </div>
      <div className='grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-6 md:px-36 px-10 py-12'>
       <div 
        className='col-span-1 flex flex-col gap-5 justify-center items-center relative bg-orange-50 rounded-md py-3'>
<div className='w-10 h-10 rounded-md bg-orange-400 flex justify-center items-center absolute -top-6'>
<Send className='text-white'/>
</div>
<div className='py-9 px-6'>
<h3 className='text-sm font-semibold mb-4 text-black'>Free Shipping</h3>
<p className='text-xs text-neutral-600'>Enjoy fast, free delivery on every order no conditions, just reliable doorstep.</p>
</div>
       </div>
       <div 
        className='col-span-1 flex flex-col gap-5 justify-center items-center relative bg-blue-50 rounded-md py-3'>
<div className='w-10 h-10 rounded-md bg-blue-400 flex justify-center items-center absolute -top-6'>
<ClockFading className='text-white'/>
</div>
<div className='my-4'>
<h3 className='text-sm font-semibold mb-4 text-black'>7 Days easy Return</h3>
<p className='text-xs px-3 text-neutral-600'>Change your mind? No worries. Return any item within 7 days.</p>
</div>
       </div>
       <div 
        className='col-span-1 flex flex-col gap-5 justify-center items-center relative bg-green-50 rounded-md py-3'>
<div className='w-10 h-10 rounded-md bg-green-400 flex justify-center items-center absolute -top-6'>
<Headset className='text-white'/>
</div>
<div className='my-4'>
<h3 className='text-sm font-semibold mb-4 text-black'>24/7 Customer Support</h3>
<p className='text-xs px-3 text-neutral-600'>We're here for you. Get expert help with our customer support.</p>
</div>
       </div>
      </div>
    </div>
        <div className="text-center py-24 px-4">
              <div className="animate-fade-in-up">
                <motion.h2 
                initial={{opacity:0,y:50}}
                whileInView={{opacity:1,y:0}}
                transition={{duration:.8}} 
                className="text-xl md:text-3xl lg:text-4xl font-extrabold text-foreground dark:text-white mb-6 leading-tight">
                  What Our Customers Say
                </motion.h2>
                <div className="w-24 h-1 bg-linear-to-r from-orange-500 to-red-600 dark:from-cyan-500 dark:to-purple-700 mx-auto mb-8 rounded-full"></div>
                <p className="text-muted-foreground text-sm md:text-lg max-w-3xl mx-auto leading-relaxed">
                  Hear from our satisfied customers about their experience with our products and services.
                </p>
              </div>
            </div>
            <style>{`
            @keyframes marqueeScroll {
                0% { transform: translateX(0%); }
                100% { transform: translateX(-50%); }
            }

            .marquee-inner {
                animation: marqueeScroll 25s linear infinite;
            }

            .marquee-reverse {
                animation-direction: reverse;
            }
        `}</style>

            <div className="marquee-row w-full mx-auto max-w-5xl overflow-hidden relative">
                <div className="absolute left-0 top-0 h-full w-20 z-10 pointer-events-none bg-linear-to-r from-background to-transparent transition-colors duration-300"></div>
                <div className="marquee-inner flex transform-gpu min-w-[200%] pt-10 pb-5">
                    {[...cardsData, ...cardsData].map((card, index) => (
                        <CreateCard key={index} card={card} />
                    ))}
                </div>
                <div className="absolute right-0 top-0 h-full w-20 md:w-40 z-10 pointer-events-none bg-linear-to-l from-background to-transparent transition-colors duration-300"></div>
            </div>

            <div className="marquee-row w-full mx-auto max-w-5xl overflow-hidden relative">
                <div className="absolute left-0 top-0 h-full w-20 z-10 pointer-events-none bg-linear-to-r from-background to-transparent transition-colors duration-300"></div>
                <div className="marquee-inner marquee-reverse flex transform-gpu min-w-[200%] pt-10 pb-5">
                    {[...cardsData, ...cardsData].map((card, index) => (
                        <CreateCard key={index} card={card} />
                    ))}
                </div>
                <div className="absolute right-0 top-0 h-full w-20 md:w-40 z-10 pointer-events-none bg-linear-to-l from-background to-transparent transition-colors duration-300"></div>
            </div>
            <Footer/>
    </>
  )
}

export default Testimonials
