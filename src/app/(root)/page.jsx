'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';
import gsap from 'gsap';
import { MotionPathPlugin } from 'gsap/MotionPathPlugin';

gsap.registerPlugin(MotionPathPlugin);

const Home = () => {
  const dotRef = useRef(null);
  const containerRef = useRef(null)
  const allContainerRef = useRef(null)

  useEffect(() => {
    gsap.to(allContainerRef.current, {
    duration: 1.5,
    opacity: 1,
    ease: 'power2.out',
  });
    gsap.to(containerRef.current, {
    delay:1,
    duration: 1.5,
    opacity: 1,
    ease: 'power2.out',
  });

    gsap.to(dotRef.current, {
      duration: 5,
      ease: 'power1.inOut',
      motionPath: {
        path: '#the-path',
        align: '#the-path',
        autoRotate: true,
        alignOrigin: [0.5, 0.5],
        start: 0.05,
        end: 0.85,
      },
    });
  }, []);

  return (
    <div className="bg-[#a597f8] w-full min-h-screen flex flex-col items-center" >
        <div className='flex flex-col w-[50%] max-lg:w-[70%] max-sm:w-[80%] justify-center items-center opacity-0 mt-[20px]' ref={allContainerRef}>

      {/* Logos */}
      <div className="flex flex-row w-full max-w-3xl gap-6 items-center justify-center -ml-[80px] relative">
        <button className='absolute left-[25%] text-xl cursor-pointer'>く</button>
        <Image src="/test.svg" width={80} height={80} alt="brand_logo_1" />
        <Image
          src="/novi.svg"
          width={30}
          height={30}
          alt="brand_logo_2"
          className="rotate-90 mb-1"
          />
      </div>
      {/* Progress Line */}
      <div className='h-[1px] w-[50%] max-2xl:w-[90%] max-sm:w-[80%] bg-white mb-3 opacity-45'/>
      {/* Weight Text */}
      <div className="flex flex-row  gap-2 my-4 px-4">
        <p className="text-6xl sm:text-8xl font-semibold">170</p>
        <p className="text-2xl sm:text-4xl italic">lbs</p>
      </div>

      <p className="text-2xl sm:text-4xl mb-10 px-4 text-center max-w-lg">
        is achievable with Novi
      </p>

      {/* Animated Path Container */}
      <div className="relative w-full max-w-md aspect-square flex items-center justify-center px-4 opacity-0" ref={containerRef}>
        {/* Moving Dot */}
        <div
          ref={dotRef}
          className="rounded-full bg-white w-4 sm:w-6 h-4 sm:h-6 absolute top-4 left-[-10px] max-sm:top-2 max-sm:left-[-20px] max-md:top-1 max-md:left-[-20px] z-20"
          />

        {/* Weight Labels */}
        <div
          className="rounded-2xl bg-white text-[#a597f8] px-3 py-1 absolute"
          style={{ top: '22%', left: '6%' }}
          >
          <p className="text-sm sm:text-base font-semibold">250 lbs</p>
        </div>

        <div
          className="rounded-2xl bg-white text-[#a597f8] px-3 py-1 absolute"
          style={{ bottom: '34%', right: '10%' }}
          >
          <p className="text-sm sm:text-base font-semibold">170 lbs</p>
        </div>

        {/* SVG with path */}
        <svg
          viewBox="10 0 200 200"
          className="w-full h-full absolute top-0 left-0 z-10"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="xMidYMid meet"
          >
          <defs>
            <linearGradient id="fadeMask" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="white" stopOpacity="0" />
              <stop offset="20%" stopColor="white" stopOpacity="1" />
              <stop offset="80%" stopColor="white" stopOpacity="1" />
              <stop offset="100%" stopColor="white" stopOpacity="0" />
            </linearGradient>

            <mask id="lineMask">
              <path
                d="M 20 26 C 125 39 109 106 204 105"
                stroke="url(#fadeMask)"
                strokeWidth="6"
                strokeLinecap="round"
                fill="none"
                />
            </mask>
          </defs>

          <path
            id="the-path"
            d="M 20 26 C 125 39 109 106 204 105"
            stroke="white"
            strokeWidth="2"
            fill="none"
            mask="url(#lineMask)"
            />
        </svg>
      </div>
      <div className='w-[50%] max-2xl:w-[90%] h-auto flex justify-center -mt-[80px]'>
      <p>Novi prescription program scientifically proven to help you reach your goal weight 58.5% faster.</p>
      </div>
      <button className='w-[50%] max-2xl:w-[90%] py-1 bg-white text-black rounded-2xl mt-4 mb-8 cursor-pointer'>Next <span className='ml-2 opacity-80'>➜</span></button>
            </div>
    </div>
  );
};

export default Home;
