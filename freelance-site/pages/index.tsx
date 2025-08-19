import type { NextPage } from "next";
import dynamic from "next/dynamic";
import Hero from "@/components/Hero";

const FeaturedWork = dynamic(() => import("@/components/FeaturedWork"));
const ContactFooter = dynamic(() => import("@/components/ContactFooter"));

const Home: NextPage = () => {
  return (
    <div className="pb-24">
      <Hero />
      <FeaturedWork />
      <ContactFooter />
    </div>
  );
};

export default Home;
