import { FiCheck } from "react-icons/fi";

export default function Hero() {
  return (
    <section
      id="about"
      className="min-h-[60vh] flex flex-col justify-center px-6 md:px-10 text-white"
      aria-labelledby="hero-heading"
    >
      <h1
        id="hero-heading"
        className="text-5xl md:text-7xl lg:text-8xl font-bold leading-tight max-w-4xl"
      >
        I develop websites that <span className="text-green-400">drive results.</span>
      </h1>

      <ul className="mt-6 text-lg space-y-3 text-gray-300" aria-label="Key value propositions">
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
          <span>AI-powered solutions.</span>
        </li>
      </ul>

      <a
        href="#work"
        className="mt-8 inline-flex w-fit items-center bg-[#1f1f1f] text-white px-6 py-3 font-semibold rounded-md hover:bg-[#2a2a2a] transition border border-white/10 focus:outline-none focus:ring-2 focus:ring-green-500/50"
      >
        View My Work
      </a>
    </section>
  );
}
