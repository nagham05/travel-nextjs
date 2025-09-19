"use client"

import { PEOPLE_URL } from '@/constants';
import Image from 'next/image'
import { useEffect, useState } from 'react'
import Reveal from './Reveal'

interface CampProps {
  backgroundImage: string;
  title: string;
  subtitle: string;
  peopleJoined: string;
}

const CampSite = ({ backgroundImage, title, subtitle, peopleJoined }: CampProps) => {
  return (
    <div
      className={"w-full h-[340px] md:h-[400px] xl:h-[640px] bg-cover bg-center bg-no-repeat rounded-3xl lg:rounded-r-5xl 2xl:rounded-5xl"}
      style={{ backgroundImage: `url(${backgroundImage})` }}
    >
      <div className="flex h-full flex-col items-start justify-between p-6 lg:px-20 lg:py-10 ">
          <div className="flex items-center justify-center gap-4  ">

            <div className="rounded-full bg-green-500 p-5">

                <Image 
                src="/folded-map.svg"
                alt="map"
                width={24}
                height={24}
                />
            </div>
              
              <div className="flex flex-col gap-1 ">
                 <h4 className='bold-18 text-white'>{title}</h4>
                 <p className='regular-14 text-white'>{subtitle}</p>

              </div>
            
            </div>
            <div className="flex justify-center items-center gap-6  ">
              <span className="flex  -space-x-4 overflow-hidden ">
                {PEOPLE_URL.map((url  ) => (
                  <Image 
                    key={url}
                    src={url }
                    alt={`person`}
                    width={40}
                    height={40}
                    className="inline-block h-10 w-10 rounded-full"
                  />
                ))}
              </span>
              <span className='bold-16 md:bold-20 text-white'>{peopleJoined}
              </span>
            </div>
        
      </div> 
    </div>
  )  

}
 

const Camp = () => {
  const slides: CampProps[] = [
    { backgroundImage: "/img-1.png", title: "Putuk Trunu Camp", subtitle: "California, USA", peopleJoined: "200+ people joined" },
    { backgroundImage: "/img-2.png", title: "Forest Camp", subtitle: "Oregon, USA", peopleJoined: "150 people joined" },
    { backgroundImage: "/img-1.png", title: "Desert Camp", subtitle: "Arizona, USA", peopleJoined: "100 people joined" },
  ]

  const [index, setIndex] = useState(0)

  useEffect(() => {
    const id = setInterval(() => {
      setIndex((prev) => (prev + 1) % slides.length)
    }, 5000)
    return () => clearInterval(id)
  }, [slides.length])

  return (
    <section className='max-container padding-container relative flex flex-col py-10 lg:mb-10 lg:py-20 xl:mb-20'>
      <Reveal className="relative w-full">
        <div className="overflow-hidden w-full">
          <div
            className="flex w-full transition-transform duration-500"
            style={{ transform: `translateX(-${index * 100}%)` }}
          >
            {slides.map((slide) => (
              <div key={slide.title} className="w-full flex-shrink-0">
                <CampSite {...slide} />
              </div>
            ))}
          </div>
        </div>

        <div className="mt-6 flex items-center justify-center gap-2">
          {slides.map((_, i) => (
            <button
              key={i}
              aria-label={`Go to slide ${i + 1}`}
              onClick={() => setIndex(i)}
              className={`h-2 w-2 rounded-full transition-all ${i === index ? 'bg-green-700 w-6' : 'bg-gray-300 hover:bg-gray-400'}`}
            />
          ))}
        </div>
      </Reveal>

      <Reveal className="flex items-end justify-end mt-10 px-6 lg:-mt-60 ">
        <div className="bg-green-700 p-8 lg:max-w-[450px] xl:max-w-[550px] xl:rounded-5xl xl:px-20 xl:py-16 relative w-full overflow-hidden rounded-3xl z-100 ">
            <h2 className='text-[24px] md:text-[30px] lg:text-[40px] leading-[120%] text-white'>
            <strong>Feeling Lost </strong> 
            And Not Knowing The Way?
          </h2>
           <p className='text-[14px] lg:text-[18px]  mt-5 text-white' >
              Starting from the anxiety of the climbers when visiting a new climbing location, 
              the possibility of getting lost is very large. 
              That's why we are here for those of you who want to start an adventure
            </p>
            <Image
              src="/quote.svg"
              alt="quote pattern"
              width={186}
              height={119}
              className="camp-quote"
            />
        </div>
          
      </Reveal>
    </section>
    )
}

export default Camp