"use client";

export default function Contact() {
  return (
    <main className="min-h-screen bg-blue-50 flex flex-col items-center py-12 px-6">
      {/* Judul */}
      <h2 className="text-3xl font-bold text-blue-800 mb-10">Contact Me </h2>

      {/* Grid 3 Kotak */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl w-full">
        {/* Kotak Email */}
        <div className="bg-white rounded-2xl shadow-md p-6 border border-blue-100">
          <h3 className="text-xl font-semibold text-blue-700 mb-4">Email</h3>
          <input
            type="email"
            placeholder="Masukkan email kamu..."
            className="w-full p-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
        </div>

        {/* Kotak Pesan */}
        <div className="bg-white rounded-2xl shadow-md p-6 border border-blue-100">
          <h3 className="text-xl font-semibold text-blue-700 mb-4">Pesan</h3>
          <textarea
            placeholder="Tulis pesan kamu..."
            className="w-full p-3 h-32 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
        </div>

        {/* Kotak Kirim */}
        <div className="bg-white rounded-2xl shadow-md p-6 border border-blue-100 flex flex-col items-center justify-center">
          <h3 className="text-xl font-semibold text-blue-700 mb-4">Kirim</h3>
          <button className="px-6 py-3 bg-gradient-to-r from-blue-400 to-blue-600 text-white font-semibold rounded-xl shadow-md hover:scale-105 transition">
            🚀 Kirim Pesan
          </button>
        </div>
      </div>
    </main>
  );
}
