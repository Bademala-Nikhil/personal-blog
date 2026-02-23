
import Sidebar from "../components/Sidebar";

export default function Articles() {
  return (
    <>
    

      <div className="flex">
        {/* LEFT SIDEBAR */}
        <Sidebar />

        {/* RIGHT CONTENT */}
        <main className="flex-1 p-10">
          <div className="max-w-[900px]">

            {/* SEARCH TITLE */}
            <h1 className="text-xl font-medium mb-8">
              Результаты поиска “Создание сайта”
            </h1>

            {/* RESULT CARD 1 */}
            <div className="bg-[#1b1b1b] rounded p-6 mb-6">
              <h2 className="text-lg font-semibold mb-2">
                Как писать код быстро и безболезненно?
              </h2>

              <p className="text-sm text-gray-400 mb-4">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                Elementum volutpat orci turpis urna. Et vestibulum, posuere
                tortor lacinia sit. Sagittis porttitor orci auctor in at
                tincidunt arcu egestas.
              </p>

              <div className="flex justify-between text-xs text-gray-500">
                <span>21.06.2020 &nbsp; • &nbsp; создание сайтов</span>
                <span className="text-blue-500 cursor-pointer">
                  перейти
                </span>
              </div>
            </div>

            {/* RESULT CARD 2 */}
            <div className="bg-[#1b1b1b] rounded p-6 mb-6">
              <h2 className="text-lg font-semibold mb-2">
                Купил новый ноутбук за 150 000 руб
              </h2>

              <div className="flex justify-between text-xs text-gray-500">
                <span>21.06.2020 &nbsp; • &nbsp; продвижение видео</span>
                <span className="text-blue-500 cursor-pointer">
                  перейти
                </span>
              </div>
            </div>

            {/* RESULT CARD 3 */}
            <div className="bg-[#1b1b1b] rounded p-6 mb-6">
              <h2 className="text-lg font-semibold mb-2">
                Как писать код быстро и безболезненно?
              </h2>

              <p className="text-sm text-gray-400 mb-4">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                Elementum volutpat orci turpis urna.
              </p>

              <div className="flex justify-between text-xs text-gray-500">
                <span>21.06.2020 &nbsp; • &nbsp; создание сайтов</span>
                <span className="text-blue-500 cursor-pointer">
                  перейти
                </span>
              </div>
            </div>

            {/* RESULT CARD 4 */}
            <div className="bg-[#1b1b1b] rounded p-6">
              <h2 className="text-lg font-semibold mb-2">
                Купил новый ноутбук за 150 000 руб
              </h2>

              <div className="flex justify-between text-xs text-gray-500">
                <span>21.06.2020 &nbsp; • &nbsp; продвижение видео</span>
                <span className="text-blue-500 cursor-pointer">
                  перейти
                </span>
              </div>
            </div>

          </div>
        </main>
      </div>
    </>
  )
}