import React, { useState } from 'react'
import logo from '../assets/images/logo.svg'
const Header = ({score}) => {
  return (
    <header className='m-4 md:mx-16 md:w-full md:max-w-[60%] z-10'>
        <div className='border-3 border-[#ffffff5c] p-2 md:p-4 rounded-lg flex justify-between items-center'>
            <div className='m-2 shrink-0 md:m-0'>
                <img src={logo} className='w-[60%] md:w-[100%]' alt="logo" />
            </div>
            <div className='bg-white py-2 px-4 md:py-4 md:px-8 rounded-sm text-center'>
                <div className='md:font-bold uppercase text-[rgb(30,49,81)]'>Score</div>
                <div className='text-5xl font-bold text-[rgb(85,81,104)] animate-fade-in'>{score}</div>
            </div>
        </div>
    </header>
  )
}

export default Header