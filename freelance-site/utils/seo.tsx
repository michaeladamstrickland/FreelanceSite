import Head from "next/head";

export const defaultSEO = {
  title: "Michael Johnson – Freelance Developer | AI & Web Apps",
  description:
    "I help startups and businesses build modern, fast, AI-powered applications. Custom dashboards, e-commerce, and automation tools.",
  keywords:
    "freelance developer, ai developer, web developer, react developer, nextjs, software engineer for hire, gpt apps",
  url: "https://example.com",
  image: "/og-preview.svg",
  siteName: "Michael Johnson Portfolio",
  twitterHandle: "@mjcode",
};

type SeoProps = Partial<typeof defaultSEO> & {
  noIndex?: boolean;
  canonical?: string;
};

/**
 * SeoHead - injects semantic SEO and social meta tags into the document head.
 * Usage: <SeoHead title="Custom Title" description="..." />
 */
export function SeoHead(props: SeoProps) {
  const meta = { ...defaultSEO, ...props };
  const robots = props.noIndex ? "noindex, nofollow" : "index, follow";
  const canonical = props.canonical ?? meta.url;

  return (
    <Head>
      <title>{meta.title}</title>
      <meta name="description" content={meta.description} />
      <meta name="keywords" content={meta.keywords} />
      <meta name="robots" content={robots} />

      {/* Open Graph */}
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content={meta.siteName} />
      <meta property="og:title" content={meta.title} />
      <meta property="og:description" content={meta.description} />
      <meta property="og:image" content={meta.image} />
      <meta property="og:url" content={canonical} />

      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:site" content={meta.twitterHandle} />
      <meta name="twitter:title" content={meta.title} />
      <meta name="twitter:description" content={meta.description} />
      <meta name="twitter:image" content={meta.image} />

      {/* Canonical */}
      <link rel="canonical" href={canonical} />
    </Head>
  );
}
