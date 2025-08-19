import { FiCheck } from "react-icons/fi";
import Image from "next/image";

export default function Hero() {
  return (
    <section
      id="about"
      className="min-h-[80vh] flex items-center px-6 md:px-10 py-20 text-white"
      aria-labelledby="hero-heading"
    >
      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div>
          <h1
            id="hero-heading"
            className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight"
          >
            I develop websites that <span className="text-green-400">drive results.</span>
          </h1>

          <ul className="mt-8 text-lg space-y-4 text-gray-300" aria-label="Key value propositions">
            <li className="flex items-start gap-3">
              <FiCheck className="mt-1 text-green-500" aria-hidden />
              <span>Custom web applications</span>
            </li>
            <li className="flex items-start gap-3">
              <FiCheck className="mt-1 text-green-500" aria-hidden />
              <span>Modern UI/UX design</span>
            </li>
            <li className="flex items-start gap-3">
              <FiCheck className="mt-1 text-green-500" aria-hidden />
              <span>AI-powered solutions</span>
            </li>
          </ul>

          <a
            href="#work"
            className="mt-10 inline-flex w-fit items-center bg-[#1f1f1f] text-white px-6 py-3 font-semibold rounded-md hover:bg-[#2a2a2a] transition border border-white/10 focus:outline-none focus:ring-2 focus:ring-green-500/50"
          >
            View My Work
          </a>
        </div>

        <div className="relative">
          <div className="absolute -top-4 -right-4 w-72 h-72 bg-green-500/20 rounded-full blur-3xl"></div>
          <div className="relative w-full max-w-md mx-auto">
            <div className="relative aspect-[4/5]">
              <Image
                src="/images/portrait.jpg"
                alt="Michael Strickland"
                className="object-contain rounded-2xl"
                fill
                sizes="(max-width: 768px) 90vw, 40vw"
                priority
                quality={95}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
