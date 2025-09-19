import Image from 'next/image'
import Reveal from './Reveal'

const Guide = () => {
  return (
    <section className='flex justify-center items-center flex-col'>
      <Reveal className="padding-container max-container w-full pb-24">
        <Image
          src="/camp.svg"
          alt="camp"
          width={48}
          height={48}
        />
       <p className='regular-18 -mt-1 mb-3 text-green-700'>
        WE ARE HERE FOR YOU
        </p >

        <div className="flex flex-wrap justify-between gap-5 lg:gap-10">

          <h2 className='text-[40px] md:text-[60px] font-bold leading-[120%] xl:max-w-[400px]'>Guide You to Easy Path</h2>
          <p className='regular-16 text-gray-600 xl:max-w-[650px]'>Only with the hilink application you will no longer get lost and get lost again, because we already support offline maps when there is no internet connection in the field.
          Invite your friends, relatives and friends to have fun in the wilderness through the valley and reach the top of the mountain  </p>
        </div>
      </Reveal>

      <Reveal className="flex justify-center items-center max-coontainer lg:px-20 relative w-full">

        <Image
        src='/boat.png'
        alt='boat'
        width={1440}
        height={600}
        className='w-full object-cover object-center lg:rounded-4xl'
        />

        <div className="absolute flex bg-white py-8 pl-5 pr-7 gap-3 rounded-3xl shadow-md md:left-[10%] lg:top-20 ">
          <Image
            src="/meter.svg"
            alt="meter"
            width={16}
            height={158}
            className='h-full w-auto'
          />
          <div className="flex justify-between items-center flex-col">
            <div className="flex w-full flex-col ">
              <div className="flex justify-between items-center w-full">
                 <p className='regular-16 text-gray-500 '>Destinstion</p>
                 <p className='bold-16 text-green-600'>48 min </p>
              </div>
              <p className='bold-20 mt-2'>Aguas Calientes</p>
            </div>
            <div className="flex w-full flex-col ">
              <p className='regular-16 text-gray-500 '>Start Track</p>              
              <h4 className='bold-20 mt-2 whitespace-nowrap'>Wonorejo Pasaruank</h4>
            </div>
          </div>


        </div>
      </Reveal>
    </section>  
  )
}

export default Guide