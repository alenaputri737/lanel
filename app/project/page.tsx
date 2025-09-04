"use client";
import Image from "next/image";

export default function Projects() {
  const projects = [
    {
      title: "Panitia Lomba",
      desc: "Dokumentasi kegiatan lomba agustusan dan pembagian hadiah.",
      img: "/images/foto1.jpg",
    },
    {
      title: "Grebeg Suro",
      desc: "Kegiatan grebeg suro acara bersih desa",
      img: "/images/foto2.jpg",
    },
  ];

  return (
    <main className="min-h-screen bg-blue-50 flex flex-col items-center py-12 px-6">
      {/* Judul */}
      <h2 className="text-3xl font-bold text-purple-700 mb-10">
        Gerakan Muda Mudi 
      </h2>

      {/* Grid Project */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl w-full">
        {projects.map((project, index) => (
          <div
            key={index}
            className="bg-gradient-to-br from-white to-purple-100 rounded-2xl shadow-md hover:shadow-xl transition transform hover:scale-105 overflow-hidden"
          >
            {/* Foto */}
            <div className="w-full h-60 relative">
              <Image
                src={project.img}
                alt={project.title}
                fill
                className="object-cover"
              />
            </div>

            {/* Keterangan */}
            <div className="p-6 text-center">
              <h3 className="text-xl font-semibold text-purple-800 mb-2">
                {project.title}
              </h3>
              <p className="text-gray-700">{project.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}
