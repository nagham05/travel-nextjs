 import Image from 'next/image'
import Button from './Button'
import Reveal from './Reveal'
 
 const Hero = () => {
   return (
    <section className='max-container padding-container flex flex-col gap-20 py-10 pb-32 md:gap-28 lg:py-20 md:flex-row overflow-x-hidden'> 
      <div className='hero-map'/>


      <Reveal className="relative z-20 flex flex-1 flex-col xl:w-1/2 ">
        <Image
         src="/camp.svg" 
          alt="camp"
          width={50}
          height={50}
          className='absolute left-[-5px] top-[-30px] w-10 lg:w-[50px]'
        />

        <h1 className='bold-52 lg:bold-88 lg:mt-3'>Putuk Truno <br/> Camp Area</h1>  
        <p className='regular-16 mt-6 text-gray-500 md:max-w-[520px] '>
          We want to be on each of your journeys seeking the satisfaction of seeing the incorruptible beauty of nature.
          We can help you on an adventure around the world in just
          one app 
        </p>

        <div className="my-11  flex flex-wrap gap-6">
          <div className="flex items-center gap-2">
            {Array(5).fill(1).map((_, i) => (
              <Image 
                key={i}
                src="/star.svg" 
                alt="star"
                width={20}
                height={20}
              />
            ))}
          </div>
          <div className='regular-16 bold-16 lg:bold-20 text-gray-500'>1.2M <span className='regular-16 lg:regular-20 ml-1  '>Excellent Reviews</span></div>
        </div> 
         
         <div className="flex flex-col w-full  gap-3 sm:flex-row">
            <Button
            type='button'
            title='Download App'
            variant='btn_green'
            />
            <Button
            type='button'
            title='How we work'
            icon='/play.svg'
            variant='btn_white'
            
            />

         </div>

      </Reveal>

      <Reveal className="relative flex flex-1 items-start  ">

        <div className="relative z-20 w-[268px] flex flex-col gap-8  rounded-3xl bg-gray-800 px-7 py-8 md:-ml-20 lg:-ml-20">

          <div className="flex flex-col">

            <div className="flex items-center justify-between ">
              <p className='regular-16 text-gray-300'>Location</p>
              <Image
                src="/close.svg" 
                alt="close"
                width={20}
                height={20}
              />                
            </div>
            <p className='bold-20 text-white'> Aguas Calientes</p>

          </div>

            <div className="flex items-center justify-between ">
              <div className="flex flex-col">
                  <p className='regular-16 block text-gray-300'>Distance</p>
                  <p className='bold-20 text-white'>173.21 mi</p>  
              </div>  
              <div className="flex flex-col">
                <p className='regular-16 block text-gray-300'>Elevation</p>
                <p className='bold-20 text-white'> 2.040 km</p>       
              </div>           
            </div>


            
        </div>
      </Reveal>
    </section> 
    )
 }
 
 export default Hero