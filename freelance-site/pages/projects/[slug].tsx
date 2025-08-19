import type { GetStaticPaths, GetStaticProps, NextPage } from "next";
import Image from "next/image";
import Link from "next/link";
import { SeoHead } from "@/utils/seo";

type Project = {
  slug: string;
  title: string;
  description: string;
  image: string;
};

const PROJECTS: Project[] = [
  {
    slug: "ai-dashboard",
    title: "AI Dashboard",
    description:
      "A modern analytics dashboard powered by AI. Real-time insights, KPI tracking, and automated anomaly detection for faster decisions.",
    image: "/images/ai-dashboard.svg",
  },
  {
    slug: "ecommerce",
    title: "E-Commerce Platform",
    description:
      "A scalable e-commerce foundation with product catalogs, checkout flow, and integrations designed for conversion.",
    image: "/images/ecommerce.svg",
  },
  {
    slug: "analytics",
    title: "Analytics App",
    description:
      "Lightweight analytics app with event tracking, cohort charts, and growth funnels to visualize product performance.",
    image: "/images/analytics.svg",
  },
];

type PageProps = {
  project: Project;
};

const ProjectPage: NextPage<PageProps> = ({ project }) => {
  return (
    <>
      <SeoHead
        title={`${project.title} – Michael Johnson`}
        description={project.description}
        image={project.image}
        canonical={`https://example.com/projects/${project.slug}`}
      />
      <article className="px-6 md:px-10 py-10 text-white">
        <nav aria-label="Breadcrumb" className="mb-6 text-sm text-gray-400">
          <Link href="/" className="hover:underline underline-offset-4">
            Home
          </Link>
          <span className="mx-2">/</span>
          <Link href="/#work" className="hover:underline underline-offset-4">
            Work
          </Link>
          <span className="mx-2">/</span>
          <span className="text-gray-200">{project.title}</span>
        </nav>

        <header className="mb-6">
          <h1 className="text-3xl md:text-5xl font-bold">{project.title}</h1>
          <p className="mt-4 text-gray-300 max-w-3xl">{project.description}</p>
        </header>

        <div className="relative w-full h-[320px] md:h-[420px] rounded-xl overflow-hidden border border-white/5">
          <Image
            src={project.image}
            alt={project.title}
            fill
            className="object-cover"
            priority
            sizes="100vw"
          />
        </div>

        <div className="mt-10">
          <a
            href="#contact"
            className="inline-flex items-center bg-white text-black px-6 py-3 font-semibold rounded-md hover:bg-gray-200 transition"
          >
            Start a Project
          </a>
        </div>
      </article>
    </>
  );
};

export const getStaticPaths: GetStaticPaths = async () => {
  return {
    paths: PROJECTS.map((p) => ({ params: { slug: p.slug } })),
    fallback: false,
  };
};

export const getStaticProps: GetStaticProps<PageProps> = async (ctx) => {
  const slug = ctx.params?.slug as string;
  const project = PROJECTS.find((p) => p.slug === slug);

  if (!project) {
    return { notFound: true };
  }

  return {
    props: { project },
  };
};

export default ProjectPage;
