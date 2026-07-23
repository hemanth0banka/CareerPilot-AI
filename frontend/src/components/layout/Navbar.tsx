import { Bell, Search, UserCircle } from "lucide-react";

const Navbar = () => {
  return (
    <header className="h-16 bg-white border-b flex items-center justify-between px-8">
      <div className="flex items-center w-full max-w-md">
        <Search className="text-gray-400 mr-3" size={20} />

        <input
          type="text"
          placeholder="Search jobs..."
          className="w-full outline-none bg-gray-100 rounded-lg px-4 py-2"
        />
      </div>

      <div className="flex items-center gap-6">
        <button className="relative">
          <Bell size={22} />

          <span className="absolute -top-1 -right-1 h-2 w-2 rounded-full bg-red-500"></span>
        </button>

        <div className="flex items-center gap-2">
          <UserCircle size={34} className="text-blue-600" />

          <div>
            <p className="font-semibold">Hemanth</p>
            <p className="text-sm text-gray-500">Software Engineer</p>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;