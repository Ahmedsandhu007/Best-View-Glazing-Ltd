import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/ui/PageHeader";
import { ContentSections, OnThisPage, PageFaqs, prepareSections } from "@/components/PageSections";
import { RichInline } from "@/components/RichText";
import { CtaBand } from "@/components/CtaBand";
import { JsonLd } from "@/components/JsonLd";
import { publishedAreas } from "@/content/areas";
import { images } from "@/content/images";
import { pages, seo } from "@/content/site";
import { breadcrumbJsonLd, faqJsonLd } from "@/lib/seo";

export const metadata: Metadata = {
  title: { absolute: seo.areas.title },
  description: seo.areas.description,
  alternates: { canonical: "/areas" },
  openGraph: { title: seo.areas.title, url: "/areas" },
};

export default function AreasPage() {
  const copy = pages.areas;
  const intro = [copy.description, ...copy.intro].filter((p) => p.trim());
  const sections = prepareSections(copy.sections);
  // The page photo sits beside the first section unless that section has a photo of its own.
  if (sections[0] && !sections[0].image) sections[0] = { ...sections[0], image: images.areas.src, imageAlt: images.areas.alt };
  const closing = sections.filter((s) => s.afterFaqs);
  const faqs = copy.faqs.filter((f) => f.question.trim() && f.answer.trim());
  return (
    <>
      <PageHeader
        eyebrow={copy.eyebrow}
        title={copy.title}
        intro={
          <div className="space-y-4 [&_a]:text-white">
            {intro.map((p) => (
              <p key={p.slice(0, 40)}>
                <RichInline text={p} />
              </p>
            ))}
          </div>
        }
        crumbs={[{ label: "Areas We Cover" }]}
      />
      <section className="section bg-white">
        <div className="container-site flex flex-col gap-14">
          <OnThisPage sections={sections} />
          <ContentSections sections={sections.filter((s) => !s.afterFaqs)} />
          {publishedAreas.length > 0 && (
            <div className="max-w-3xl">
              <h2 className="text-2xl font-bold md:text-3xl">Town pages</h2>
              <ul className="mt-5 flex flex-wrap gap-2">
                {publishedAreas.map((a) => (
                  <li key={a.slug}>
                    <Link
                      href={`/areas/${a.slug}`}
                      className="inline-flex items-center rounded-[4px] border border-line px-3 py-1.5 text-sm font-medium text-charcoal transition-colors hover:border-teal hover:text-teal"
                    >
                      {a.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </section>
      <PageFaqs id="areas-faqs" heading={copy.faqsHeading} faqs={faqs} />
      {closing.length > 0 && (
        <section className="section bg-white">
          <div className="container-site flex flex-col gap-14">
            <ContentSections sections={closing} />
          </div>
        </section>
      )}
      <CtaBand />
      <JsonLd data={[breadcrumbJsonLd([{ name: "Areas We Cover", path: "/areas" }]), ...(faqs.length > 0 ? [faqJsonLd(faqs)] : [])]} />
    </>
  );
}
