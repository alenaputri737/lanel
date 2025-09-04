"use client";
import Image from "next/image";

export default function Page() {
  const skills = [
    { name: "HTML", desc: "Membuat struktur halaman web.", img: "/images/html.jpg", color: "bg-orange-100" },
    { name: "CSS", desc: "Memberikan gaya pada tampilan web.", img: "/images/css.jpg", color: "bg-blue-100" },
    { name: "JavaScript", desc: "Membuat web lebih interaktif.", img: "/images/js.jpg", color: "bg-yellow-100" },
    { name: "React", desc: "Membangun UI modern.", img: "/images/react.jpg", color: "bg-cyan-100" },
    { name: "Vercel", desc: "Deploy website Next.js dengan mudah.", img: "/images/vercel.jpg", color: "bg-gray-100" },
  ];

  return (
    <main className="flex flex-col items-center justify-center min-h-screen p-6 bg-blue-50">
      <h1 className="text-3xl font-bold mb-8 text-blue-800">Keahlian Saya </h1>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 max-w-4xl w-full">
        {skills.map((skill, index) => (
          <div
            key={index}
            className={`${skill.color} p-6 rounded-2xl shadow-md hover:shadow-xl transition transform hover:scale-105 flex flex-col items-center`}
          >
            <Image
              src={skill.img}
              alt={skill.name}
              width={60}
              height={60}
              className="mb-4"
            />
            <h2 className="text-xl font-semibold text-gray-800">{skill.name}</h2>
            <p className="text-gray-600 text-center mt-2">{skill.desc}</p>
          </div>
        ))}
      </div>
    </main>
  );
}
