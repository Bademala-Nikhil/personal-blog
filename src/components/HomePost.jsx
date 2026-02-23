import { IoPlay } from "react-icons/io5";

export default function HomePost({
  image,
  title,
  desc,
  date,
  category,
  actionText,
  showPlay,
}) {
  return (
    <div className="bg-[#1b1b1b] rounded overflow-hidden mb-8">
      
      {/* IMAGE */}
      <div className="relative h-[260px]">
        <img
          src={image}
          className="w-full h-full object-cover"
        />

        {/* PLAY ICON (optional) */}
        {showPlay && (
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-16 h-16 rounded-full bg-blue-600 flex items-center justify-center">
              <IoPlay className="text-white text-3xl ml-1" />
            </div>
          </div>
        )}
      </div>

      {/* CONTENT */}
      <div className="p-6">
        <h2 className="text-lg font-semibold mb-2">
          {title}
        </h2>

        {desc && (
          <p className="text-sm text-gray-400 mb-4">
            {desc}
          </p>
        )}

        <div className="flex justify-between items-center text-xs text-gray-500">
          <span>
            {date} &nbsp; • &nbsp; {category}
          </span>

          <span className="text-blue-500 cursor-pointer">
            {actionText}
          </span>
        </div>
      </div>
    </div>
  )
}