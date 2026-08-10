import { siteConfig } from "@/lib/site";
import { skills } from "@/content/skills/skills";
import { education } from "@/content/education/education";
import { certifications } from "@/content/certifications/certifications";
import { socials } from "@/content/socials/socials";

const KEY_SKILL_CATEGORIES = ["languages", "ai-ml-dl", "computer-vision", "backend", "frontend"];

function buildJsonLd(): object[] {
  const knownSkills = skills
    .filter((skill) => KEY_SKILL_CATEGORIES.includes(skill.category))
    .map((skill) => skill.name);

  const sameAs = socials
    .filter((social) => social.id === "github" || social.id === "linkedin")
    .map((social) => social.url);

  const alumniOf = education.map((entry) => ({
    "@type": "CollegeOrUniversity",
    name: entry.institution,
  }));

  const person = {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": `${siteConfig.domain}/#person`,
    name: siteConfig.name,
    alternateName: "YusufOS",
    jobTitle: "AI Engineer",
    description: siteConfig.description,
    url: siteConfig.domain,
    image: `${siteConfig.domain}/og-image.png`,
    email: `mailto:${siteConfig.email}`,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Chennai",
      addressRegion: "Tamil Nadu",
      addressCountry: "IN",
    },
    sameAs,
    knowsAbout: knownSkills,
    alumniOf,
    hasCredential: certifications.map((cert) => ({
      "@type": "EducationalOccupationalCredential",
      name: cert.name,
      awardedBy: { "@type": "Organization", name: cert.issuer },
      competencyRequired: cert.skills,
    })),
  };

  const webSite = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${siteConfig.domain}/#website`,
    name: "YusufOS",
    url: siteConfig.domain,
    description: siteConfig.description,
    publisher: { "@id": `${siteConfig.domain}/#person` },
    inLanguage: "en",
  };

  return [person, webSite];
}

export function JsonLd() {
  const data = buildJsonLd();

  return (
    <>
      {data.map((schema, index) => (
        <script
          key={index}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}
    </>
  );
}
