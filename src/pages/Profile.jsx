import Sidebar from "../components/Sidebar";
import profilephoto from "../assets/profilephoto.jpg";
export default function Profile() {
  return (
    <div className="flex min-h-screen bg-[#0f0f0f] text-white">

      {/* LEFT SIDEBAR */}
      <Sidebar />

      {/* RIGHT CONTENT */}
      <main className="flex-1 px-16 py-10">

        <h1 className="text-2xl mb-10">Профиль</h1>

        <div className="flex gap-20">

          {/* FORM SECTION */}
          <div className="w-[420px]">
            <div className="mb-6">
              <label className="text-sm text-gray-400">
                Имя
              </label>
              <input
                type="text"
                value="Александр Провостин"
                className="w-full bg-transparent border-b border-gray-600 py-2 outline-none"
              />
            </div>

            <div className="mb-6">
              <label className="text-sm text-gray-400">
                Email
              </label>
              <input
                type="email"
                value="alex.provo@mail.com"
                className="w-full bg-transparent border-b border-gray-600 py-2 outline-none"
              />
            </div>

            <div className="mb-6">
              <label className="text-sm text-gray-500">
                Новый пароль
              </label>
              <input
                type="password"
                placeholder="Новый пароль"
                className="w-full bg-transparent border-b border-gray-700 py-2 outline-none"
              />
            </div>

            <div className="mb-10">
              <label className="text-sm text-gray-500">
                Подтвердите пароль
              </label>
              <input
                type="password"
                placeholder="Подтвердите пароль"
                className="w-full bg-transparent border-b border-gray-700 py-2 outline-none"
              />
            </div>

            <button className="bg-blue-600 px-6 py-2 rounded">
              Сохранить
            </button>
          </div>

          {/* AVATAR SECTION */}
          <div className="text-center">
            <img
              src={profilephoto}
              className="w-48 h-48 object-cover rounded"
            />
            <button className="text-blue-500 text-sm mt-4">
              выбрать аватар
            </button>
          </div>

        </div>
      </main>
    </div>
  )
}