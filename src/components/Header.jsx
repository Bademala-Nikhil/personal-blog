import React, { useState } from "react";
import { ChevronDown, Menu, X } from "lucide-react";

export default function Header() {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      {/* ================= HEADER ================= */}
      <div className="fixed top-0 left-0 md:left-[300px] w-full md:w-[calc(100%-300px)] h-[60px] bg-black text-white flex items-center px-4 z-[1000]">

        {/* MOBILE HEADER */}
        <div className="flex items-center w-full md:hidden">

          {/* MENU BUTTON */}
          <button onClick={() => setMenuOpen(!menuOpen)} className="mr-4">
            {menuOpen ? <X size={26} /> : <Menu size={26} />}
          </button>

          {/* SEARCH */}
          <input
            type="text"
            placeholder="Поиск по блогу"
            className="flex-1 h-[40px] bg-[#2c2c2c] px-4 text-[13px] rounded outline-none placeholder-gray-400"
          />
        </div>

        {/* DESKTOP HEADER */}
        <div className="hidden md:flex items-center w-full">

          {/* LEFT MENU */}
          <div className="flex items-center gap-6 text-[13px]">

            <button>ГЛАВНАЯ</button>

            {/* DROPDOWN */}
            <div
              className="relative"
              onMouseEnter={() => setDropdownOpen(true)}
              onMouseLeave={() => setDropdownOpen(false)}
            >
              <button className="flex items-center gap-1 bg-indigo-600 px-3 py-1 rounded">
                СТАТЬИ <ChevronDown size={14} />
              </button>

              {dropdownOpen && (
                <div className="absolute top-[40px] left-0 w-[165px] bg-indigo-600 rounded-b-md shadow-lg">
                  <ul className="flex flex-col p-3 gap-2 text-[13px]">
                    <li className="cursor-pointer hover:text-gray-200">Создание сайтов</li>
                    <li className="cursor-pointer hover:text-gray-200">Интернет-маркетинг</li>
                    <li className="cursor-pointer hover:text-gray-200">Продвижение видео</li>
                  </ul>
                </div>
              )}
            </div>

            <button>ОБО МНЕ</button>
            <button>РЕКЛАМА</button>
          </div>

          {/* RIGHT SIDE */}
          <div className="ml-auto flex items-center gap-6">

            <button>ПРОФИЛЬ</button>

            <input
              type="text"
              placeholder="Поиск по блогу"
              className="w-[212px] h-[40px] bg-[#2c2c2c] px-4 text-[13px] rounded outline-none placeholder-gray-400"
            />

          </div>
        </div>
      </div>

      {/* ================= MOBILE MENU ================= */}
      {menuOpen && (
        <div className="fixed inset-0 bg-black text-white z-[999] md:hidden">

          <div className="h-full w-full overflow-y-auto pt-[60px]">

            {/* COVER IMAGE */}
            <div className="w-full h-[100px] overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1517336714731-489689fd1ca8"
                alt=""
                className="w-full h-full object-cover"
              />
            </div>

            {/* PROFILE */}
            <div className="flex items-center gap-4 mt-4 px-4">

              <img
                src="https://randomuser.me/api/portraits/men/32.jpg"
                alt=""
                className="w-[65px] h-[65px] rounded-full border-2 border-white"
              />

              <div>
                <h3 className="font-semibold">Дмитрий Валак</h3>
                <p className="text-gray-400 text-[13px]">
                  блог front-end разработчика
                </p>
              </div>
            </div>

            {/* NAV LINKS (VERTICAL) */}
            <div className="flex flex-col gap-4 mt-6 px-4 text-[18px]">

              <button onClick={() => setMenuOpen(false)}>Создание сайтов</button>
              <button onClick={() => setMenuOpen(false)}>Интернет-маркетинг</button>
              <button onClick={() => setMenuOpen(false)}>Продвижение видео</button>

              <button
                onClick={() => setMenuOpen(false)}
                className="text-blue-500"
              >
                Обо мне
              </button>

              <button onClick={() => setMenuOpen(false)}>Реклама</button>
              <button onClick={() => setMenuOpen(false)}>Профиль</button>

            </div>

            {/* ACTION BUTTONS (VERTICAL FIX) */}
            <div className="flex flex-col gap-4 mt-8 px-4">

              <button
                onClick={() => setMenuOpen(false)}
                className="w-full h-[45px] bg-red-500 rounded-full text-white flex items-center justify-center"
              >
                Мои работы
              </button>

              <button
                onClick={() => setMenuOpen(false)}
                className="w-full h-[45px] bg-indigo-600 rounded-full text-white flex items-center justify-center"
              >
                Написать мне
              </button>

            </div>

          </div>
        </div>
      )}
    </>
  );
}