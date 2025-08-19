export default function ContactFooter() {
  return (
    <section
      id="contact"
      className="mt-24 px-6 md:px-10 py-20 bg-[#0b0b0b] text-white border-t border-white/5"
      aria-labelledby="contact-heading"
    >
      <h2 id="contact-heading" className="text-2xl font-bold mb-4">
        Let’s Build Something Great
      </h2>
      <p className="mb-6 text-gray-400 max-w-2xl">
        Looking for a developer who delivers real results? I take on a limited
        number of projects each month.
      </p>
      <a
        href="https://calendly.com/yourbooking"
        target="_blank"
        rel="noreferrer"
        className="inline-block bg-green-500 text-black px-6 py-3 rounded-md hover:bg-green-400 transition font-semibold"
      >
        Book a Free Call
      </a>
    </section>
  );
}
