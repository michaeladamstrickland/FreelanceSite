import Image from "next/image";

type Props = {
  title: string;
  image: string;
  url: string;
};

export default function ProjectCard({ title, image, url }: Props) {
  return (
    <a
      href={url}
      className="group relative block rounded-xl overflow-hidden bg-zinc-900 border border-white/5 hover:border-white/10 transition"
      aria-label={title}
    >
      <div className="relative h-56 w-full">
        <Image
          src={image}
          alt={title}
          fill
          sizes="(min-width: 768px) 33vw, 100vw"
          className="object-cover opacity-80 transition-opacity duration-200 group-hover:opacity-100"
          priority={false}
        />
        {/* Soft border highlight */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 rounded-xl ring-1 ring-white/5"
        />
        {/* Bottom gradient overlay + title (closer to mock) */}
        <div className="absolute inset-x-0 bottom-0 h-24 md:h-28 bg-gradient-to-t from-black/70 via-black/40 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 p-4 md:p-5">
          <h3 className="text-base md:text-lg font-semibold text-white">{title}</h3>
        </div>
      </div>
    </a>
  );
}
