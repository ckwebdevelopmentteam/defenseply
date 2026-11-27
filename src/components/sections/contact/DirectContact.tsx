import { cn } from "@/lib/cn";
import { ArrowRight, Mail, MessageCircle, Phone } from "lucide-react";
import { company } from "@/data/company";
import {
  ContactEyebrow,
  contactCopy,
  contactGrid,
  contactHeading,
} from "./ContactUI";
export function DirectContact() {
  return (
    <section
      className={cn(contactGrid, "items-center bg-[#f8f7f4] max-[800px]:block")}
      aria-label="Direct contact details"
    >
      <div className={cn(contactCopy, "py-[54px] max-[800px]:hidden")}>
        <ContactEyebrow>Direct contact</ContactEyebrow>
        <h2 className={contactHeading}>Have a project in mind?</h2>
        <p className="mt-3 text-[13px] text-contact-muted">
          Let&apos;s talk about the right WPC and PVC solutions for your space.
        </p>
      </div>
      <div className="mr-[clamp(24px,6vw,92px)] grid min-w-0 grid-cols-1 min-[1200px]:grid-cols-2 max-[800px]:mr-0">
        <div
          className="flex min-h-[100px] items-center gap-3 border-l border-contact-line px-5 py-4 text-base text-contact-ink max-[520px]:border-l-0"
        >
          <Phone size={25} className="shrink-0" />
          <span className="grid gap-1.5 max-[520px]:gap-1">
            <small className="text-sm uppercase text-contact-muted">
              Call us
            </small>
            {company.phones.map((phone) => (
              <a key={phone.href} href={phone.href} className="whitespace-nowrap hover:underline">
                {phone.number}<span className="sr-only"> ({phone.label})</span>
              </a>
            ))}
          </span>
        </div>
        <a
          className="flex min-w-0 min-h-[100px] items-center gap-3 border-t border-l border-contact-line px-5 py-4 text-base text-contact-ink min-[1200px]:border-t-0 max-[520px]:border-l-0"
          href={company.emailHref}
        >
          <Mail size={25} className="shrink-0" />
          <span className="grid min-w-0 gap-1.5 max-[520px]:gap-1">
            <small className="text-sm uppercase text-contact-muted">
              Email
            </small>
            <span className="break-all">{company.email}</span>
          </span>
        </a>
        <a
          className="flex min-h-[70px] items-center gap-3 border-t border-l border-contact-line px-5 py-4 text-base text-contact-ink min-[1200px]:col-span-2 max-[520px]:border-l-0"
          href={company.whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
        >
          <MessageCircle size={25} />
          <span className="grid gap-1.5 max-[520px]:gap-1">
            <small className="text-sm uppercase text-contact-muted">
              WhatsApp
            </small>
            Chat with us
          </span>
          <ArrowRight size={15} />
        </a>
      </div>
    </section>
  );
}
