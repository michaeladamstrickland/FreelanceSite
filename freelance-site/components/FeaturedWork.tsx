import ProjectCard from "@/components/ProjectCard";

export default function FeaturedWork() {
  return (
    <section id="work" className="mt-24 px-6 md:px-10 text-white">
      <h2 className="text-sm tracking-widest uppercase text-gray-400 mb-6">
        Featured Work
      </h2>
      <div className="grid gap-6 md:grid-cols-3">
        <ProjectCard
          title="AI Dashboard"
          image="/images/ai-dashboard.svg"
          url="/projects/ai-dashboard"
        />
        <ProjectCard
          title="E-Commerce Platform"
          image="/images/ecommerce.svg"
          url="/projects/ecommerce"
        />
        <ProjectCard
          title="Analytics App"
          image="/images/analytics.svg"
          url="/projects/analytics"
        />
      </div>
    </section>
  );
}
