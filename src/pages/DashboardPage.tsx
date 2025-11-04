import { useState } from "react";
import { useNavigate } from "react-router";
import Swal from "sweetalert2";

interface User {
  name: string;
  email: string;
}

export default function DashboardPage() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isAvatarOpen, setIsAvatarOpen] = useState(false);

  const user: User = {
    name: "Ibnu Darma",
    email: "ibnu@example.com",
  };

  const navigate = useNavigate();

  const handleLogout = async () => {
    const confirm = await Swal.fire({
      title: "Yakin?",
      text: "Kamu akan mengakhiri sesi?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Ya, logout",
      cancelButtonText: "Batal",
    });

    if (!confirm.isConfirmed) return;

      await Swal.fire({
        icon: "success",
        title: "Sampai jumpa kembali 👋",
        text: "Logout berhasil!",
        timer: 2000,
        showConfirmButton: false,
      });

      navigate("/login");
  };

  return (
    <div className="min-h-screen bg-gray-100">
      {/* NAVBAR */}
      <nav className="bg-white border-b shadow-sm">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <span className="text-xl font-semibold text-blue-600 tracking-wide">
              MyDashboard
            </span>
          </div>

          {/* Desktop menu */}
          <div className="hidden md:flex items-center gap-6">
            <a href="#" className="text-gray-600 hover:text-gray-900">
              Home
            </a>
            <a href="#" className="text-gray-600 hover:text-gray-900">
              Reports
            </a>
            <a href="#" className="text-gray-600 hover:text-gray-900">
              Settings
            </a>
          </div>

          {/* Avatar Dropdown */}
          <div className="relative">
            <button
              className="flex items-center gap-2"
              onClick={() => setIsAvatarOpen(!isAvatarOpen)}
            >
              <img
                src="https://ui-avatars.com/api/?name=Ibnu&background=3b82f6&color=fff"
                alt="avatar"
                className="w-9 h-9 rounded-full"
              />
            </button>

            {isAvatarOpen && (
              <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-md border text-sm py-2 z-20 animate-fadeIn">
                <div className="px-4 py-2 border-b">
                  <p className="font-medium text-gray-800">{user.name}</p>
                  <p className="text-gray-500 text-xs">{user.email}</p>
                </div>

                <button
                  className="w-full text-left px-4 py-2 text-red-600 hover:bg-red-50"
                  onClick={handleLogout}
                >
                  Logout
                </button>
              </div>
            )}
          </div>

          {/* Mobile hamburger */}
          <button
            className="md:hidden text-gray-700"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? (
              <svg className="w-6 h-6" fill="none" stroke="currentColor">
                <path strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="w-6 h-6" fill="none" stroke="currentColor">
                <path strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>

        {/* Mobile menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-white border-t shadow-sm px-4 py-3 space-y-2">
            <a href="#" className="block text-gray-600 hover:text-gray-900">
              Home
            </a>
            <a href="#" className="block text-gray-600 hover:text-gray-900">
              Reports
            </a>
            <a href="#" className="block text-gray-600 hover:text-gray-900">
              Settings
            </a>
          </div>
        )}
      </nav>

      {/* PAGE CONTENT */}
      <main className="max-w-7xl mx-auto p-6">
        <h1 className="text-2xl font-bold text-gray-800">Dashboard</h1>
        <p className="text-gray-600 mt-2">Selamat datang {user.name}! 🎉</p>

        {/* Example content */}
        <div className="mt-6 p-6 bg-white rounded-lg shadow">
          <h2 className="text-lg font-semibold text-gray-700 mb-2">
            Statistik
          </h2>
          <p className="text-gray-600">
            Tambahkan konten dashboard kamu di sini.
          </p>
        </div>
      </main>
    </div>
  );
}
