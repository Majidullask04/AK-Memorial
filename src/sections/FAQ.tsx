import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { siteData } from '../content/siteData';

export default function FAQ() {
  return (
    <section id="faq" className="border-t border-hairline bg-band py-20 lg:py-24">
      <div className="shell grid gap-10 lg:grid-cols-[0.78fr_1.22fr] lg:gap-16">
        <div>
          <p className="meta">Patient questions</p>
          <h2 className="mt-3 text-[32px] font-semibold leading-[1.1] sm:text-[40px]">
            Before you visit
          </h2>
          <p className="mt-4 max-w-sm text-[16px] leading-relaxed text-ink-muted">
            The answers below cover booking, chamber locations, credentials and what a first visit involves.
            If something is still unclear, the clinic phone lines are the quickest route.
          </p>
        </div>

        <div className="card px-5 sm:px-7">
          <Accordion type="single" collapsible className="w-full">
            {siteData.faqs.map((faq, index) => (
              <AccordionItem key={faq.question} value={`faq-${index}`}>
                <AccordionTrigger>{faq.question}</AccordionTrigger>
                <AccordionContent>{faq.answer}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
}
