import React from 'react'
import { useRecoilState } from 'recoil'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { menuAtom } from '../store/menuAtom'

const Navbar = () => {
  const [menuRead, menuFnc] = useRecoilState(menuAtom);

  const menuHandler = () => {
    menuFnc(true);
  }

  useGSAP(() => {
    if(menuRead) {
      // enter if true
      gsap.to(".menu", {
        height: "100%",
        duration: 1.6,
        delay: 0.1,
        opacity: 100,
        display: "flex",
        ease: 'back.inOut'
      })
    }
    else {
      // enter if false
      gsap.to(".menu", {
        height: "0%",
        duration: 1.3,
        opacity: 0,
        display: "none",
        ease: 'back.inOut'
      })
    }
  }, [menuRead]);

  return (
    <div className='flex justify-between items-center px-4 sm:px-6 md:px-9 py-3 bg-transparent absolute top-0 left-0 w-full '>
      <h1 
        className={`text-xl sm:text-2xl md:text-2xl font-bold cursor-pointer uppercase tracking-wider`}
      >
        Logo
      </h1>
      <h1 
        onClick={menuHandler} 
        className={`text-xl sm:text-2xl md:text-2xl font-semibold cursor-pointer`}
      >
        Menu
      </h1>
    </div>
  )
}

export default Navbar