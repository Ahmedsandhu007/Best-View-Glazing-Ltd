import Link from "next/link";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { areaGroups } from "@/content/areas";
import { sections, site } from "@/content/site";

type Props = {
  /** Show the region descriptions. */
  detailed?: boolean;
  /** List only the areas that have a published page. */
  publishedOnly?: boolean;
};

export function AreasWeCover({ detailed = false, publishedOnly = false }: Props) {
  const copy = sections.areas;
  const columns = areaGroups.length > 5 ? "lg:grid-cols-3" : "lg:grid-cols-5";
  return (
    <section id="areas" className="section bg-white">
      <div className="container-site">
        <SectionHeading eyebrow={copy.eyebrow} title={copy.title} intro={copy.description} />
        <div className={`mt-12 grid gap-8 sm:grid-cols-2 ${columns}`}>
          {areaGroups.map((group) => (
            <div key={group.slug} id={group.slug} className="border-t-2 border-charcoal pt-5">
              <h3 className="font-heading text-[1.0625rem] font-semibold text-charcoal">{group.region}</h3>
              {detailed && <p className="mt-2 text-[0.9375rem] leading-relaxed text-muted">{group.intro}</p>}
              <ul className="mt-4 space-y-2">
                {(publishedOnly ? group.areas.filter((a) => a.published) : group.areas).map((area) => (
                  <li key={area.slug}>
                    {area.published ? (
                      <Link
                        href={`/areas/${area.slug}`}
                        className="text-[0.9375rem] text-ink underline decoration-line underline-offset-4 transition-colors hover:text-teal hover:decoration-teal"
                      >
                        {area.name}
                      </Link>
                    ) : (
                      <span className="text-[0.9375rem] text-ink">{area.name}</span>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-12 flex flex-col gap-4 rounded-[4px] border border-line bg-ivory p-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[0.9375rem] text-ink">{copy.note}</p>
          <Button href={site.enquiryPath} className="shrink-0">
            {copy.buttonLabel}
          </Button>
        </div>
      </div>
    </section>
  );
}
