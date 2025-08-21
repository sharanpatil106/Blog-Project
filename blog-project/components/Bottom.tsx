import React from 'react'

export default function Bottom() {
  return (
    <div className='border-r-4 border-l-4 mt-[0px] h-[300px] py-16 bg-gray-100 ml-[0px] mr-[0px]'>
      <div className='text-center'>
        <h2 className='text-3xl font-bold mb-4'>Stay Updated</h2>
        <p className='text-gray-600 text-lg mb-8 font-bold'>Subscribe to our newsletter and never miss our latest articles and insights</p>
        <div className='flex flex-col sm:flex-row gap-4 max-w-md mx-auto'>
            <input type="email" placeholder='Enter your email' className='flex-1 px-4 py-3 rounded-lg border placeholder:font-bold border-gray-300 focus:ring-2 focus:ring-primary focus:border-transparent'/>
            <button className='bg-blue-600 text-white text-xl px-6 py-3 rounded-lg font-bold hover:bg-blue-700 transition-colors'>Subscribe</button>
        </div>
      </div>
    </div>
  )
}
