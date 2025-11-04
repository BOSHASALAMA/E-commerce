import { Button } from '@/components/ui/button'
import Image from 'next/image'

const About = () => {
  return (
    <div>
       <div className="animate-fade-in-up">
          <h2 className="text-center text-3xl md:text-5xl lg:text-6xl font-extrabold text-foreground dark:text-white mb-6 leading-tight">
              About US 
         </h2>
          <div className="w-24 h-1 bg-linear-to-r from-orange-500 to-red-600 mx-auto mb-8 rounded-full"></div>
         
        </div>
    <div className="grid grid-cols-3 gap-4 py-4 px-7 md:px-32 ">
      <div className="bg-orange-500 text-white p-4 pb-40 col-span-3 md:col-span-1 rounded-3xl flex flex-col  gap-3 relative">
        <h2 className="text-lg font-bold">Free-Spirited Fashion</h2>
        <p>Get Street Style Savvy with our edgy<br/> and trendy clothing.</p>
        <Button className='w-[40%] relative z-2 bg-orange-50 text-orange-500 dark:text-orange-500'>SHOP NOW</Button>
<div className='w-full pt-32'>      
    <Image src="https://kitpapa.net/glamz/wp-content/uploads/2025/09/image-110.webp" width={300} height={200} alt='' className="absolute bottom-0 right-0"/>
</div>
      </div>

      <div className="col-span-3 md:col-span-2 flex flex-col gap-4 ">
        <div className="bg-green-300 p-4 flex-1 rounded-3xl relative">
          <h3 className="text-md font-semibold">Elegant Furniture</h3>
          <p className='py-3'>Upgrade your home with our <br/> innovative furniture designs.</p>
          <div className='w-full pt-32'>      
    <Image src="https://kitpapa.net/couchly/wp-content/uploads/2024/07/Elegant-Furniture.png" width={300} height={200} alt='' className="absolute bottom-0 right-0"/>
</div>
<Button className='relative z-2 bg-green-50 text-green-400 dark:text-green-400'> EXPLORE NOW</Button>
        </div>
        <div className="bg-green-400 p-4 flex-1 rounded-3xl relative">
          <h3 className="text-md font-semibold">Unleash the Power of Sound</h3>
          <p className='py-3'>Shop premium gadgets and smartphones at <br/>Telemobile Electronics. Find the newest models.</p>
                 <div className='w-full pt-32'>      
    <Image src="https://kitpapa.net/audibee/wp-content/uploads/2024/10/Hero-Main-Image.png" width={200} height={150} alt='' className="absolute bottom-0 right-0"/>
</div>
<Button className='relative z-2 bg-green-50 text-green-400 dark:text-green-400'> EXPLORE NOW</Button>

        </div>
      </div>     
    </div>
    </div>
  )
}

export default About
