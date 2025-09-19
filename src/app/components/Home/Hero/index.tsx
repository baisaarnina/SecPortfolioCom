'use client'
import Image from 'next/image'
import Link from 'next/link'
import CountUp from 'react-countup'

const Hero = () => {
  return (
    <section id='home' className='bg-black'>
      <div className='container xl:pt-7 pt-16'>
        <div className='grid grid-cols-1 lg:grid-cols-12 items-center'>
          <div className='lg:col-span-6'>
            <h1 className='font-semibold mb-5 text-white lg:text-start text-center sm:leading-20 leading-16'>
              Geroncio Nicasio
            </h1>
            <p className='text-white/55 text-lg font-normal mb-10 lg:text-start text-center'>
              "I believe sushi is more than food—it is an art of balance, where every grain of rice, every cut of fish, and every gesture of care tells a story of respect, harmony, and devotion to tradition".
            </p>
            <div className='flex flex-col sm:flex-row gap-10 items-center justify-center lg:justify-start'>
              <div>
                <p className='text-xl text-primary'>
                  <CountUp end={14} duration={5} />+
                </p>
                <p className='text-white text-lg '>
                  Years of Experience
                </p>
              </div>
              <div>
                <p className='text-xl text-primary '>
                  5
                </p>
                <p className='text-white text-lg '>
                  Company Served
                </p>
              </div>

            </div>
          </div>
          <div className='lg:col-span-6 flex justify-center relative'>
            {/* <div className='flex bg-white p-2 gap-5 items-center bottom-10 left-10 rounded-xl absolute'>
              <Image
                src={'/images/hero/34.jpg'}
                alt='pizza-image'
                width={68}
                height={68}
              />
              <p className='text-lg font-normal'>
                Over 50+ <br /> signature dishes
              </p>
            </div> */}
            <Image
              src='/images/hero/main.png'
              alt='nothing'
              width={1000}
              height={805}
            />
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
