"use client";
import Image from "next/image";
import { useState } from "react";

export default function About() {
  const [showMotivation, setShowMotivation] = useState(false);

  return (
    <main className="min-h-screen bg-blue-50 flex flex-col items-center py-12 px-6">
      {/* Judul */}
      <header className="mb-12 text-center">
        <h1 className="text-4xl font-bold text-blue-800 mb-2">Tentang Saya </h1>
        <p className="text-gray-600 text-lg">
          Kenali saya lebih dekat dan jangan lupa connect lewat sosmed!
        </p>
      </header>

      {/* Konten utama: Foto + Deskripsi */}
      <section className="flex flex-col md:flex-row items-center gap-10 mb-12 max-w-4xl w-full">
        {/* Foto Profil */}
        <div className="flex-shrink-0">
          <Image
            src="/images/nel.jpg"
            alt="Foto Profil"
            width={220}
            height={220}
            className="rounded-2xl shadow-xl border-4 border-white"
          />
        </div>

        {/* Deskripsi + Sosmed */}
        <div className="flex-1">
          <div className="bg-white rounded-2xl shadow-md p-6 border border-blue-100">
            <p className="text-gray-700 leading-relaxed text-lg mb-6 text-center md:text-left">
              Halo! Saya <span className="font-semibold text-blue-700">Neyla Rofiana Zahwa</span>,  
              siswi kelas XI RPL A di <span className="font-semibold">SMKN 8 MALANG</span>.  
              Saya mengambil jurusan <span className="font-semibold">RPL (Rekayasa Perangkat Lunak)</span>.  
              Dalam pembelajaran web, saya sedang mempelajari tentang{" "}
              <span className="font-semibold text-blue-700">Next.js</span>. 🚀
            </p>

            {/* Tombol Sosial Media */}
            <div className="flex flex-wrap justify-center md:justify-start gap-4">
              <a
                href="https://www.instagram.com/nelllaayyy"
                target="_blank"
                className="px-6 py-3 bg-gradient-to-r from-pink-300 to-pink-500 text-white font-semibold rounded-xl shadow-md hover:shadow-lg hover:scale-105 transition transform"
              >
                🌸 Instagram
              </a>
              <a
                href="https://wa.link/gzsbto"
                target="_blank"
                className="px-6 py-3 bg-gradient-to-r from-green-300 to-green-500 text-white font-semibold rounded-xl shadow-md hover:shadow-lg hover:scale-105 transition transform"
              >
                💬 WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Motivasi */}
      <section className="max-w-xl text-center">
        {!showMotivation ? (
          <button
            onClick={() => setShowMotivation(true)}
            className="px-8 py-3 bg-gradient-to-r from-blue-400 to-blue-600 text-white font-semibold rounded-xl shadow-md hover:scale-105 transition transform"
          >
            🎯 Lihat Motivasi
          </button>
        ) : (
          <div className="bg-blue-200/70 backdrop-blur-sm rounded-3xl shadow-lg p-8 border border-blue-300 transition-all duration-500">
            <p className="text-blue-900 font-semibold text-xl leading-relaxed">
              💡 "Jangan pernah menyerah!  
              Setiap baris kode yang kamu tulis membawa kamu semakin dekat menjadi programmer hebat."
            </p>
            <button
              onClick={() => setShowMotivation(false)}
              className="mt-6 px-6 py-2 bg-gradient-to-r from-red-400 to-red-600 text-white font-medium rounded-lg shadow-md hover:scale-105 transition transform"
            >
              ✖ Tutup
            </button>
          </div>
        )}
      </section>
    </main>
  );
}
