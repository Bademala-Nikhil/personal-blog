import React from "react";
import { FaInstagram, FaVk, FaPinterest } from "react-icons/fa";

export default function Sidebar() {
  return (
    <div className="hidden md:block w-[300px] h-screen bg-[#1f1f1f] text-white relative">

      {/* Top Image */}
      <div className="w-full h-[180px] overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1517336714731-489689fd1ca8"
          alt="cover"
          className="w-full h-full object-cover"
        />
      </div>

      {/* Profile Image (CENTERED) */}
      <div className="absolute top-[130px] left-1/2 -translate-x-1/2">
        <img
          src="https://randomuser.me/api/portraits/men/32.jpg"
          alt="profile"
          className="w-[100px] h-[100px] rounded-full border-2 border-white object-cover"
        />
      </div>

      {/* Content */}
      <div className="mt-[80px] flex flex-col items-center text-center px-4">

        <h2 className="text-[18px] font-semibold mt-[40px]">
          Дмитрий Валак
        </h2>

        <p className="text-gray-400 text-sm mt-1">
          блог front-end разработчика
        </p>

        {/* Social Icons */}
        <div className="flex gap-4 mt-4">
          <div className="bg-pink-500 p-2 rounded-full"><FaInstagram /></div>
          <div className="bg-blue-500 p-2 rounded-full"><FaVk /></div>
          <div className="bg-red-500 p-2 rounded-full"><FaPinterest /></div>
        </div>

        {/* Description */}
        <p className="text-gray-300 text-sm mt-6 leading-relaxed px-2">
          Front-end разработчик. Практик верстки сайтов...
        </p>

        {/* Buttons */}
        <div className="flex gap-4 mt-8">
          <button className="w-[120px] h-[40px] bg-red-500 rounded-full">
            Мои работы
          </button>
          <button className="w-[120px] h-[40px] bg-indigo-600 rounded-full">
            Написать мне
          </button>
        </div>

      </div>
    </div>
  );
}