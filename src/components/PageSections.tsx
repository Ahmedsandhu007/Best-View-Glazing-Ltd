import Image from "next/image";
import { ArticleBody } from "@/components/RichText";
import { FaqAccordion } from "@/components/FAQ";
import { slugify } from "@/lib/cms/limits";

/** A content section written in the CMS: an H2, a body (one block per line) and an optional photo. */
export type PageSection = {
  heading: string;
  paragraphs: string[];
  image?: string;
  imageAlt?: string;
  /** Which side the photo sits on at desktop width. */
  imageSide?: string;
  /** Show this section after the questions and answers (a closing call to action). */
  afterFaqs?: boolean;
  /** Address of the section on the page (#…); empty = made from the heading. */
  anchor?: string;
};

export type PreparedSection = PageSection & { id: string };

/** Drops empty sections and gives each one the id its links point to. */
export function prepareSections(sections: PageSection[] | undefined): PreparedSection[] {
  return (sections ?? [])
    .filter((s) => s.heading?.trim() || (s.paragraphs ?? []).some((p) => p.trim()))
    .map((s, i) => ({ ...s, id: s.anchor?.trim() || slugify(s.heading ?? "") || `section-${i + 1}` }));
}

/** "On this page" links, shown when the page is long enough to need them. */
export function OnThisPage({ sections }: { sections: PreparedSection[] }) {
  const links = sections.length >= 4 ? sections.filter((s) => s.heading?.trim()) : [];
  if (links.length === 0) return null;
  return (
    <nav aria-label="On this page" className="max-w-3xl rounded-[4px] border border-line bg-ivory px-5 py-4">
      <p className="font-heading text-sm font-semibold uppercase tracking-[0.12em] text-teal">On this page</p>
      <ol className="mt-3 grid gap-x-6 gap-y-1.5 text-[0.9375rem] sm:grid-cols-2">
        {links.map((s) => (
          <li key={s.id}>
            <a href={`#${s.id}`} className="text-ink underline decoration-line underline-offset-4 hover:text-teal hover:decoration-teal">
              {s.heading}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}

export function ContentSections({ sections }: { sections: PreparedSection[] }) {
  return sections.map((s, i) => {
    const hasImage = Boolean(s.image);
    const imageLeft = s.imageSide === "left";
    return (
      <div key={s.id} id={s.id} className={`scroll-mt-24 ${hasImage ? "grid gap-8 lg:grid-cols-12 lg:items-center lg:gap-14" : "max-w-3xl"}`}>
        {hasImage ? (
          <div className={`relative aspect-[4/3] overflow-hidden rounded-[4px] border border-line bg-ivory lg:col-span-5 ${imageLeft ? "lg:order-first" : "lg:order-last"}`}>
            <Image src={s.image as string} alt={s.imageAlt ?? ""} fill priority={i === 0} sizes="(min-width: 1024px) 460px, 100vw" className="object-cover" />
          </div>
        ) : null}
        {/* min-w-0: a wide table scrolls inside its own box instead of widening the page on phones */}
        <div className={hasImage ? "min-w-0 lg:col-span-7" : ""}>
          {s.heading?.trim() ? <h2 className="text-2xl font-bold md:text-3xl">{s.heading}</h2> : null}
          <div className="[&>p]:text-[1.0625rem] [&>p]:leading-relaxed">
            <ArticleBody blocks={s.paragraphs ?? []} />
          </div>
        </div>
      </div>
    );
  });
}

export function PageFaqs({ id, heading, faqs }: { id: string; heading: string; faqs: { question: string; answer: string }[] }) {
  if (faqs.length === 0) return null;
  return (
    <section id={id} className="section scroll-mt-24 bg-ivory" aria-labelledby={`${id}-heading`}>
      <div className="container-site grid gap-10 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-4">
          <p className="eyebrow">Questions</p>
          <h2 id={`${id}-heading`} className="mt-3 text-2xl font-bold md:text-3xl">
            {heading}
          </h2>
        </div>
        <div className="lg:col-span-8">
          <FaqAccordion items={faqs.map((f, i) => ({ slug: `faq-${i}`, question: f.question, answer: f.answer }))} />
        </div>
      </div>
    </section>
  );
}
