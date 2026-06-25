"use client"
import { useRouter } from "next/navigation";

export default function Home() {
  const router = useRouter();

  const contactclick = (name) => {
    router.push(name);
  };

  return (
    <>
      {/* Hero Section */}
      <section className="flex flex-col items-center justify-center text-center min-h-screen bg-gradient-to-b from-rose-50 via-beige-100 to-orange-50 text-gray-800 px-4">
        {/* Headings */}
        <h1 className="text-4xl md:text-6xl font-bold mb-4 transition-transform duration-300 hover:scale-110">
          Hi, I am{" "}
          <span className="text-rose-600 font-extrabold">Nida Ashiq</span>
        </h1>

        <h2 className="text-2xl md:text-3xl font-semibold mb-8 text-gray-600 hover:text-rose-500 transition-colors duration-300">
          I am a MERN Stack Developer
        </h2>

        {/* Buttons */}
        <div className="flex gap-4">
          <button
            onClick={() => contactclick("/projects")}
            className="px-8 py-3 bg-rose-400 text-white font-semibold rounded-full shadow-md hover:bg-rose-500 hover:shadow-rose-200 transition-all duration-300 hover:scale-105"
          >
            View My Work
          </button>

          <button
            onClick={() => contactclick("/contact")}
            className="px-8 py-3 bg-transparent border-2 border-rose-400 text-rose-500 font-semibold rounded-full hover:bg-rose-400 hover:text-white hover:shadow-md transition-all duration-300 hover:scale-105"
          >
            Contact Me
          </button>
        </div>
      </section>
    </>
  );
}
