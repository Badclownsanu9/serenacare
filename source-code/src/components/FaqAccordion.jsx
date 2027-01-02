import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { useLang } from "@/context/LanguageContext";
import { faqs } from "@/data/faq";

// Accessible expandable FAQ accordion (Radix).
export default function FaqAccordion() {
    const { lang } = useLang();
    return (
        <Accordion type="single" collapsible className="mx-auto w-full max-w-3xl space-y-3">
            {faqs.map((f, i) => {
                const item = f[lang];
                return (
                    <AccordionItem
                        key={i}
                        value={`faq-${i}`}
                        className="overflow-hidden rounded-3xl border border-brand-line bg-white px-6 shadow-card transition-colors data-[state=open]:border-brand-green/30"
                    >
                        <AccordionTrigger className="py-5 text-left text-[15px] font-semibold leading-relaxed text-brand-ink hover:no-underline hover:text-brand-green" data-testid={`faq-trigger-${i}`}>
                            <span className="flex items-baseline gap-3">
                                <span className="font-display text-brand-green/50">{String(i + 1).padStart(2, "0")}</span>
                                {item.q}
                            </span>
                        </AccordionTrigger>
                        <AccordionContent className="pb-6 pl-9 text-sm leading-relaxed text-brand-grey" data-testid={`faq-content-${i}`}>
                            {item.a}
                        </AccordionContent>
                    </AccordionItem>
                );
            })}
        </Accordion>
    );
}
