
import Sidebar from "../components/Sidebar";
import work from "../assets/work.jpg";
import code from "../assets/code.jpg";
export default function Works() {
  return (
    <>


      <div className="flex">
        <Sidebar />

        <main className="flex-1 p-10">
          <div className="max-w-[900px]">

            <h1 className="text-xl font-medium mb-8">
              Мои работы
            </h1>

            {/* WORK CARD 1 */}
            <div className="bg-[#1b1b1b] rounded mb-8 flex overflow-hidden">
              <img
                src={work}
                className="w-[45%] object-cover"
              />

              <div className="p-6 flex-1">
                <h2 className="text-lg font-semibold mb-2">
                  altermono.com
                </h2>

                <p className="text-sm text-gray-400 mb-4">
                 Lorem ipsum dolor sit amet, consectetur adipiscing elit. Elementum volutpat orci turpis urna. Et vestibulum, posuere tortor lacinia sit. Sagittis porttitor orci auctor in at tincidunt arcu egestas. Fusce arcu sodales lacinia eu auctor nunc nam id. Diam sit sed volutpat massa. Egestas ornare vel volutpat.
                </p>

                <div className="flex gap-2 mb-6 text-xs">
                  <span className="bg-orange-500 px-2 py-1 rounded">Дизайн</span>
                  <span className="bg-orange-500 px-2 py-1 rounded">Создание сайтов</span>
                  <span className="bg-orange-500 px-2 py-1 rounded">SMM</span>
                </div>

                <button className="bg-blue-600 px-4 py-2 rounded text-sm">
                  Перейти на сайт
                </button>
              </div>
            </div>

            {/* WORK CARD 2 */}
            <div className="bg-[#1b1b1b] rounded flex overflow-hidden">
              <img
                src={code}
                className="w-[45%] object-cover"
              />

              <div className="p-6 flex-1">
                <h2 className="text-lg font-semibold mb-2">
                  codedoco.com
                </h2>

                <p className="text-sm text-gray-400 mb-4">
                 Lorem ipsum dolor sit amet, consectetur adipiscing elit. Elementum volutpat orci turpis urna. Et vestibulum, posuere tortor lacinia sit. Sagittis porttitor orci auctor in at tincidunt arcu egestas. Fusce arcu sodales lacinia eu auctor nunc nam id. Diam sit sed volutpat massa. Egestas ornare vel volutpat.
                </p>

                <div className="flex gap-2 mb-6 text-xs">
                  <span className="bg-orange-500 px-2 py-1 rounded">Дизайн</span>
                  <span className="bg-orange-500 px-2 py-1 rounded">Создание сайтов</span>
                  <span className="bg-orange-500 px-2 py-1 rounded">SMM</span>
                </div>

                <button className="bg-blue-600 px-4 py-2 rounded text-sm">
                  Перейти на сайт
                </button>
              </div>
            </div>

          </div>
        </main>
      </div>
    </>
  )
}