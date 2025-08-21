import React from 'react'
import { FaTwitter } from "react-icons/fa";
import { FaGithub } from "react-icons/fa";
import { FaLinkedin } from "react-icons/fa";
import { FaRegCopyright } from "react-icons/fa";

export default function Footer() {
  return (
    <div className='bg-gray-800 text-white mr-[0px] ml-[0px] border-r-4 border-l-4 border-b-4  rounded-bl-[10px] rounded-br-[10px] mb-[0px] h-[400px]'>
      <div className='max-w-9xl flex flex-nowrap ml-[100px]  mx-auto px-4 sm:px-6 lg:px-8 py-12'>

        <div>
            <h3 className='text-2xl font-bold mb-4'>TechBlog</h3>
            <p className='text-gray-300 font-semibold text-xl mb-6 max-w-[500px]'>Your go-to source for the latest in web development, programming tutorials, and technology insights.</p>
            <div className='flex space-x-4'>
              <FaTwitter className='text-gray-300 text-xl hover:text-white cursor-pointer'/>
              <FaGithub className='text-gray-300 text-xl hover:text-white cursor-pointer'/>
              <FaLinkedin className='text-gray-300 text-xl hover:text-white cursor-pointer'/>
            </div>
        </div>

        <div className='ml-[200px] w-[300px]'>
          <h4 className='text-2xl  font-semibold mb-4'>Quick Links</h4>
          <ul className='space-y-2 text-xl font-semibold text-gray-300'>
            <li>Home</li>
            <li>About</li>
            <li>Contact</li>
            <li>Pivacy Policy</li>
          </ul>
        </div>

        <div className='ml-[100px] w-auto'>
          <h4 className='text-2xl font-semibold mb-4'>Categories</h4>
          <ul className='space-y-2 text-xl font-semibold text-gray-300'>
            <li>Web Development</li>
            <li>React</li>
            <li>TypeScript</li>
            <li>Next.js</li>
          </ul>
        </div>
      </div>
      
      <div className='text-center mb-[50px] border-gray-700 border-t-[1px] flex align-middle justify-center'>
        <FaRegCopyright className='font-semibold text-xl mt-[44px] mb-[40px] mr-[5px]'/><p className='font-semibold text-xl mt-[40px] mb-[40px] '>2024 TechBlog. All rights reserved.</p>  
      </div>      
    </div>
  )
}