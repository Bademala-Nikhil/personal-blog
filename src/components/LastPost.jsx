export default function LastPost({ image }) {
  return (
    <div className="mt-14">

      {/* POST CARD */}
      <div className="bg-[#1b1b1b] rounded overflow-hidden border border-blue-500">
        
        {/* IMAGE */}
        <img
          src={image}
          className="w-full h-[280px] object-cover"
        />

        {/* CONTENT */}
        <div className="p-6">
          <h2 className="text-lg font-semibold mb-3">
            Как я сходил на FrontEnd Conf 2021
          </h2>

          <p className="text-sm text-gray-400 leading-relaxed mb-4">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit.
            Elementum volutpat orci turpis urna. Et vestibulum, posuere tortor
            lacinia sit. Sagittis porttitor orci auctor in at tincidunt arcu
            egestas. Fusce arcu sodales lacinia eu auctor nunc nam id.
            Diam sit sed volutpat massa. Egestas ornare vel volutpat.
          </p>

          <div className="flex justify-between text-xs text-gray-500">
            <span>21.06.2020 &nbsp; • &nbsp; создание сайтов</span>
            <span className="text-blue-500 cursor-pointer">читать</span>
          </div>
        </div>
      </div>

      {/* PAGINATION */}
      <div className="flex justify-center gap-3 mt-8 text-sm">
        <button className="w-8 h-8 bg-[#1b1b1b] rounded">&lt;</button>
        <button className="w-8 h-8 bg-[#1b1b1b] rounded">1</button>
        <button className="w-8 h-8 bg-blue-600 rounded">2</button>
        <button className="w-8 h-8 bg-[#1b1b1b] rounded">3</button>
        <button className="w-8 h-8 bg-[#1b1b1b] rounded">&gt;</button>
      </div>

    </div>
  )
}