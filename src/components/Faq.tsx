import { faqs, whatsappLink } from "@/lib/site";
import { Reveal } from "./Reveal";
import { RichText } from "./policy/RichText";
import { SectionHeading } from "./SectionHeading";
import { Plus, WhatsApp } from "./icons";

export function Faq() {
  return (
    <section id="faq" className="mx-auto max-w-7xl px-4 py-12 sm:px-8 sm:py-32">
      <div className="grid gap-6 sm:gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SectionHeading
            align="left"
            title={
              <>
                Good to <em className="text-berry-600">know</em>
              </>
            }
            intro="Everything you might wonder before ordering. Can’t find your answer? We’re one message away."
          />
          <Reveal delay={250}>
            <a
              href={whatsappLink("Hi Vini! I have a quick question 😊")}
              target="_blank"
              rel="noopener noreferrer"
              className="group mt-5 inline-flex items-center gap-2 rounded-full active:scale-[0.97] sm:mt-8 border border-ink/15 bg-white px-6 py-3 text-[0.84rem] font-medium tracking-wide text-ink transition duration-300 hover:-translate-y-0.5 hover:border-ink hover:bg-ink hover:text-cream"
            >
              <WhatsApp className="size-4 transition-transform duration-500 group-hover:-rotate-12 group-hover:scale-110" />
              Ask a question
            </a>
          </Reveal>
        </div>

        <div className="overflow-hidden rounded-[1.4rem] bg-porcelain px-4 shadow-soft ring-1 ring-ink/[0.04] sm:rounded-none sm:border-t sm:border-ink/8 sm:bg-transparent sm:px-0 sm:shadow-none sm:ring-0">
          {faqs.map((f, i) => (
            <Reveal key={f.q} delay={i * 80} className="[&:last-child_details]:border-b-0 sm:[&:last-child_details]:border-b">
              <details className="group border-b border-ink/8 sm:py-2" open={i === 0}>
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 font-serif text-[1.05rem] leading-snug text-ink active:text-berry-600 sm:gap-6 sm:py-5 transition-all duration-300 hover:translate-x-1.5 hover:text-berry-600 sm:text-[1.35rem]">
                  {f.q}
                  <span className="grid size-8 shrink-0 place-items-center rounded-full border border-ink/12 sm:size-9 text-ink-soft transition-all duration-500 ease-[cubic-bezier(.2,.75,.2,1)] group-hover:border-ink/40 group-open:rotate-[135deg] group-open:border-ink group-open:bg-ink group-open:text-cream">
                    <Plus className="size-4" />
                  </span>
                </summary>
                <p className="faq-answer max-w-2xl pb-4 pr-2 text-[0.88rem] sm:pb-6 sm:pr-12 sm:text-[0.97rem] leading-relaxed text-ink-soft">
                  <RichText text={f.a} />
                </p>
              </details>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
