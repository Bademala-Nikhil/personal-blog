
import Sidebar from "../components/Sidebar";
import code from "../assets/code.jpg";
import aboutone from "../assets/aboutone.jpg";
import abouttwo from "../assets/abouttwo.jpg";

export default function About() {
  return (
    <>
   

      <div className="flex">
        {/* LEFT SIDEBAR */}
        <Sidebar />

        {/* RIGHT CONTENT */}
        <main className="flex-1 p-10">
          <div className="bg-[#1b1b1b] rounded p-8 max-w-[900px]">

            {/* BACK */}
            <div className="text-sm text-gray-400 mb-4 cursor-pointer">
              ← вернуться назад
            </div>

            {/* TITLE */}
            <h1 className="text-2xl font-semibold mb-2">
              Как создавать сайты легко
            </h1>

            {/* META */}
            <div className="text-xs text-gray-500 mb-6">
              21.06.2020 &nbsp; • &nbsp; создание сайтов
            </div>

            {/* TEXT */}
            <p className="text-sm text-gray-300 leading-relaxed mb-6">
             Lorem ipsum dolor sit amet, consectetur adipiscing elit. Elementum volutpat orci turpis urna. Et vestibulum, posuere tortor lacinia sit. Sagittis porttitor orci auctor in at tincidunt arcu egestas. Fusce arcu sodales lacinia eu auctor nunc nam id. Diam sit sed volutpat massa. Egestas ornare vel volutpat. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Elementum volutpat orci turpis urna. Et vestibulum, posuere tortor lacinia sit. Sagittis porttitor orci auctor in at tincidunt arcu egestas. Fusce arcu sodales lacinia eu auctor nunc nam id. Diam sit sed volutpat massa. Egestas ornare vel volutpat.


            </p>

            <p className="text-sm text-gray-300 leading-relaxed mb-6">
             Lorem ipsum dolor sit amet, consectetur adipiscing elit. Elementum volutpat orci turpis urna. Et vestibulum, posuere tortor lacinia sit. Sagittis porttitor orci auctor in at tincidunt arcu egestas. Fusce arcu sodales lacinia eu auctor nunc nam id. Diam sit sed volutpat massa. Egestas ornare vel volutpat.
            </p>

            {/* IMAGE */}
            <img
              src={code}
              className="w-full h-100 rounded mb-6"
            />

            {/* MORE TEXT */}
            <p className="text-sm text-gray-300 leading-relaxed">
             Lorem ipsum dolor sit amet, consectetur adipiscing elit. Elementum volutpat orci turpis urna. Et vestibulum, posuere tortor lacinia sit. Sagittis porttitor orci auctor in at tincidunt arcu egestas. Fusce arcu sodales lacinia eu auctor nunc nam id. Diam sit sed volutpat massa. Egestas ornare vel volutpat. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Elementum volutpat orci turpis urna. Et vestibulum, posuere tortor lacinia sit. Sagittis porttitor orci auctor in at tincidunt arcu egestas. Fusce arcu sodales lacinia eu auctor nunc nam id. Diam sit sed volutpat massa. Egestas ornare vel volutpat.
            </p>

          </div>
          {/* INTERESTING TO READ */}
<div className="mt-14">
  <h3 className="text-sm text-gray-300 mb-4">
    Интересно почитать
  </h3>

  <div className="grid grid-cols-2 gap-6 text-sm">
    <div>
      <p className="text-yellow-400 cursor-pointer">
        Как я сходил на FrontEnd Conf 2021
      </p>
      <span className="text-xs text-gray-500">
        21.06.2020
      </span>
    </div>

    <div>
      <p className="text-yellow-400 cursor-pointer">
        Как писать код быстро и ...
      </p>
      <span className="text-xs text-gray-500">
        21.06.2020
      </span>
    </div>

    <div>
      <p className="text-yellow-400 cursor-pointer">
        Купил новый ноутбук за 150 000 руб
      </p>
      <span className="text-xs text-gray-500">
        21.06.2020
      </span>
    </div>

    <div>
      <p className="text-yellow-400 cursor-pointer">
        Купил новый ноутбук за 150 000 руб
      </p>
      <span className="text-xs text-gray-500">
        21.06.2020
      </span>
    </div>
  </div>
</div>
{/* COMMENTS */}
<div className="mt-14">
  <h3 className="text-sm text-gray-300 mb-4">
    Обсуждение
  </h3>

  <textarea
    placeholder="Текст комментария"
    className="w-full bg-transparent border-b border-gray-600 text-sm text-gray-300 outline-none resize-none pb-2"
  />

  <button className="mt-4 bg-blue-600 px-4 py-2 rounded text-sm">
    Отправить
  </button>
</div>
{/* COMMENT LIST */}
<div className="mt-10 space-y-8">

  {/* COMMENT 1 */}
  <div className="flex gap-4">
    <img
      src={aboutone}
      className="w-10 h-10 rounded-full"
    />

    <div>
      <div className="flex items-center gap-2 text-sm">
        <span className="font-medium">Дмитрий Валака</span>
        <span className="text-xs text-gray-500">
          1 неделю назад
        </span>
      </div>

      <p className="text-sm text-gray-400 mt-2">
        Et vestibulum, posuere tortor lacinia sit. Sagittis
        porttitor orci auctor in at tincidunt arcu egestas.
        Fusce arcu sodales lacinia eu auctor nunc nam id.
      </p>

      <span className="text-xs text-blue-500 cursor-pointer mt-1 inline-block">
        ответить
      </span>
    </div>
  </div>

  {/* COMMENT 2 */}
  <div className="flex gap-4">
    <img
      src={abouttwo}
      className="w-10 h-10 rounded-full"
    />

    <div>
      <div className="flex items-center gap-2 text-sm">
        <span className="font-medium">Джонни</span>
        <span className="text-xs text-gray-500">
          1 неделю назад
        </span>
      </div>

      <p className="text-sm text-gray-400 mt-2">
        Et vestibulum, posuere tortor lacinia sit. Sagittis
        porttitor orci auctor in at tincidunt arcu egestas.
      </p>

      <span className="text-xs text-blue-500 cursor-pointer mt-1 inline-block">
        ответить
      </span>
    </div>
  </div>

</div>
        </main>
      </div>
    </>
  )
}