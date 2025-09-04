import Image from "next/image";

export default function Home() {
  return (
    <main className="flex flex-col items-center justify-center min-h-screen bg-blue-100">
      {/* Judul dengan background biru */}
      <div className="w-full bg-blue-300 py-6">
        <h1 className="text-4xl font-bold text-center text-white">
          Selamat Datang di Portofolio Saya 🎉
        </h1>
      </div>

      {/* Foto profil */}
      <div className="mt-10">
        <Image
          src="/images/profile.jpg" // simpan fotonya di folder public/images
          alt="Foto Profil"
          width={200}
          height={200}
          className="rounded-full shadow-lg"
        />
      </div>

      {/* Sosial Media */}
      <div className="mt-8 flex gap-6 text-lg">
        <a
          href="https://www.tiktok.com/@username"
          target="_blank"
          className="text-pink-600 hover:underline"
        >
          TikTok
        </a>
        <a
          href="https://www.instagram.com/username"
          target="_blank"
          className="text-purple-600 hover:underline"
        >
          Instagram
        </a>
        <a
          href="https://wa.me/628123456789"
          target="_blank"
          className="text-green-600 hover:underline"
        >
          WhatsApp
        </a>
      </div>
    </main>
  );
}
