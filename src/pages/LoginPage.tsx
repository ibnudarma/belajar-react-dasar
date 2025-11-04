import { useState } from "react";
import Swal from "sweetalert2";
import { useNavigate } from "react-router";

export default function LoginPage() {
  const navigate = useNavigate();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    setLoading(true);

    console.log("Username:", username);
    console.log("Password:", password);

    // Simulate API login
    setTimeout(() => {
      setLoading(false);

      Swal.fire({
        icon: "success",
        title: "Login Berhasil",
        text: "Selamat datang kembali!",
        timer: 2000,
        showConfirmButton: false,
      });

      setTimeout(() => {
        navigate("/dashboard");
      }, 2000);
    }, 1000);
  };

  return (
    <div className="min-h-screen flex justify-center items-center bg-linear-to-br from-blue-100 via-white to-blue-200">
      <div className="bg-white/80 backdrop-blur-sm w-full max-w-md rounded-xl shadow-xl p-8 border border-gray-200">
        {/* Header */}
        <h1 className="text-3xl font-bold text-gray-900 text-center mb-1">
          Selamat Datang
        </h1>
        <p className="text-sm text-gray-500 text-center mb-6">
          Masukkan username dan password Anda
        </p>

        {/* Form */}
        <form className="space-y-5" onSubmit={handleSubmit}>
          {/* Username */}
          <div>
            <label htmlFor="username" className="block text-black text-sm mb-1">
              Username <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              id="username"
              className="w-full border rounded-md px-3 py-2 text-sm focus:outline-none focus:ring focus:ring-blue-300"
              placeholder="email@contoh.com"
              autoComplete="off"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
            />
          </div>

          {/* Password */}
          <div>
            <label htmlFor="password" className="block text-black text-sm mb-1">
              Password <span className="text-red-500">*</span>
            </label>
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                id="password"
                className="w-full border rounded-md px-3 py-2 text-sm focus:outline-none focus:ring focus:ring-blue-300"
                placeholder="Kata Sandi"
                autoComplete="off"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />

            </div>
          </div>

          {/* Show + Lupa Password */}
          <div className="flex items-center justify-between text-sm">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                id="showPassword"
                type="checkbox"
                className="accent-blue-600"
                checked={showPassword}
                onChange={(e) => setShowPassword(e.target.checked)}
              />
              <span className="text-gray-700">Lihat password</span>
            </label>

            <a href="#" className="text-blue-600 hover:underline">
              Lupa password?
            </a>
          </div>

          {/* Button */}
          <button
            type="submit"
            disabled={!username || !password || loading}
            className={`w-full font-medium py-2 rounded-md text-white flex items-center justify-center gap-2
            ${
              !username || !password || loading
                ? "bg-gray-400 cursor-not-allowed"
                : "bg-blue-600 hover:bg-blue-700"
            }`}
          >
            {loading && (
              <span className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
            )}
            {loading ? "Memproses..." : "Login"}
          </button>
        </form>
      </div>

      {/* Footer */}
      <footer className="absolute bottom-4 text-center text-gray-500 text-sm">
        © {new Date().getFullYear()} Hak Cipta. Semua Hak Dilindungi.
      </footer>
    </div>
  );
}
