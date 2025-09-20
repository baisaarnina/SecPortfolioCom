'use client'

import Image from 'next/image'

const Cook = () => {
  return (
    <section className='relative bg-black' id='about'>
      <div className='container px-4' >
        {/* <div className='absolute right-0 bottom-[-18%] xl:block hidden'>
          <Image
            src='/images/Cook/1.png'
            alt='burger-image'
            width={463}
            height={622}
          />
        </div> */}
        <div className='grid grid-cols-1 lg:grid-cols-12 my-16 space-x-5'>
          <div className='lg:col-span-6 flex lg:justify-start justify-center'>
            <Image
              src='/images/Cook/sec.png'
              alt='nothing'
              width={636}
              height={808}
            />
          </div>
          <div className='lg:col-span-6 flex flex-col justify-center items-center lg:items-start'>
            <p className='text-primary text-lg font-normal mb-3 tracking-widest uppercase lg:text-start text-center'>
              About Me
            </p>
            <h2 className='lg:text-start text-center text-white'>
              Forged with Skill, Served with Strength.
            </h2>
            <p className='text-white/60 text-lg font-normal my-5 text-start'>
              With over a decade of experience as a professional Sushi Chef, I have built a respected reputation for managing sushi cuisines with precision and artistry.
              My journey has been shaped by a dedication to both taste and presentation—treating every dish as a canvas where tradition meets creativity.
            </p>
            <p className='text-white/60 text-lg font-normal mb-10 text-start'>
              Beyond preparation, I take pride in the craft of decorating and presenting sushi that delights the senses, always striving to exceed customer expectations.
              For me, sushi is not just food—it is a performance of skill, passion, and respect for the culture it represents.
            </p>
            {/* <button className='text-xl font-medium rounded-full text-white py-3 px-8 duration-300 bg-primary w-fit border border-primary hover:bg-transparent hover:text-primary hover:cursor-pointer'>
              Learn more
            </button> */}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Cook
