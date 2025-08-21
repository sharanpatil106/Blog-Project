import React from 'react';

export default function Header() {
  return (
    <header className="bg-white border-r-4 border-l-4 border-t-4  h-[80px]  mb-[10px] border-gray-200 rounded-t-[10px] ">
      <div className="w-full mx-auto  py-3 flex items-center mt-3  justify-start">
        
        <div className="text-3xl ml-[50px] font-bold text-gray-900">TechBlog</div>

        <nav className="flex space-x-9 ml-[100px] text-lg font-medium text-gray-600">
          <a href="#" className="hover:text-black">Home</a>
          <a href="#" className="hover:text-black">About</a>
          <a href="#" className="hover:text-black">Contact</a>
        </nav>

      </div>
    </header>
  );
}