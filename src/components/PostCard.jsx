export default function PostCard({ image, title, date }) {
  return (
    <div className="h-[180px] lg:h-[195px] rounded-lg overflow-hidden relative group cursor-pointer">

      {/* IMAGE */}
      <img
        src={image}
        alt=""
        className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
      />

      {/* OVERLAY */}
      <div className="absolute inset-0 bg-black/40"></div>

      {/* TEXT */}
      <div className="absolute bottom-3 left-3 right-3">
        <h3 className="text-sm font-semibold">{title}</h3>
        <p className="text-xs text-gray-300 mt-1">{date}</p>
      </div>

    </div>
  );
}