import Sidebar from "../components/Sidebar";
import PostCard from "../components/PostCard";
import { FaCamera } from "react-icons/fa";
import { IoPlay } from "react-icons/io5";
import HomePost from "../components/HomePost";
import LastPost from "../components/LastPost";

import fourone from "../assets/fourone.jpg";
import fourtwo from "../assets/fourtwo.jpg";
import fourthree from "../assets/fourthree.jpg";
import fourfour from "../assets/fourfour.jpg";

import threeone from "../assets/threeone.jpg";
import threetwo from "../assets/threetwo.jpg";
import threethree from "../assets/threethree.jpg";

export default function Home() {
  return (
    <div className="flex bg-black text-white min-h-screen">

      {/* SIDEBAR */}
      <Sidebar />

      {/* MAIN */}
      <main className="flex-1 pt-[100px] px-6 lg:px-10">

        {/* CENTER WRAPPER */}
        <div className="max-w-[1200px] mx-auto">

          {/* ================= TOP CARDS ================= */}
          <div className="
            grid gap-6
            grid-cols-1
            sm:grid-cols-2
            lg:grid-cols-4
          ">
            <PostCard image={fourone} title="Отдых на природе" date="21.09.2020" />
            <PostCard image={fourtwo} title="Заканчиваю сложный проект" date="15.09.2020" />
            <PostCard image={fourthree} title="Переехал в новую квартиру" date="11.09.2020" />
            <PostCard image={fourfour} title="Осень пришла!" date="28.08.2020" />
          </div>

          {/* ================= INPUT BOX ================= */}
          <div className="mt-10 bg-[#1b1b1b] p-6 rounded-lg relative">

            <h3 className="text-gray-300 mb-2">Напишите что-нибудь</h3>

            {/* ICONS */}
            <div className="absolute bottom-4 right-4 flex gap-3">
              
              <button className="w-10 h-10 rounded-full bg-gray-300 flex items-center justify-center hover:bg-[#3a3a3a]">
                <FaCamera className="text-gray-600 text-sm" />
              </button>

              <button className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center hover:bg-blue-700">
                <IoPlay className="text-white text-lg ml-[2px]" />
              </button>

            </div>
          </div>

          {/* ================= TEXT CARD ================= */}
          <div className="mt-6 bg-[#1b1b1b] p-6 rounded-lg">

            <p className="text-sm text-gray-400">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Elementum volutpat orci turpis urna.
              Et vestibulum, posuere tortor lacinia sit. Sagittis porttitor orci auctor in at tincidunt arcu egestas.
              Fusce arcu sodales lacinia eu auctor nunc nam id. Diam sit sed volutpat massa. Egestas ornare vel volutpat.
            </p>

            <span className="text-xs text-gray-500 mt-2 block">
              21.06.2020
            </span>

          </div>

          {/* ================= POSTS ================= */}
          <div className="mt-12 space-y-6">

            <HomePost
              image={threeone}
              title="Как писать код быстро и безболезненно?"
              desc="Lorem ipsum dolor sit amet, consectetur adipiscing elit..."
              date="21.06.2020"
              category="создание сайтов"
              actionText="читать"
              showPlay={false}
            />

            <HomePost
              image={threetwo}
              title="Купил новый ноутбук за 150 000 руб"
              date="21.06.2020"
              category="продвижение видео"
              actionText="оставить комментарий"
              showPlay={true}
            />

          </div>

          {/* ================= LAST POST ================= */}
          <div className="mt-10">
            <LastPost image={threethree} />
          </div>

        </div>
      </main>
    </div>
  );
}