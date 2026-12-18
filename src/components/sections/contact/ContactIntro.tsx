import { cn } from "@/lib/cn";
import { ArrowRight } from "lucide-react";
import {
  ContactEyebrow,
  contactCopy,
  contactGrid,
  contactLede,
  contactOutline,
} from "./ContactUI";
export function ContactIntro() {
  return (
    <section className={contactGrid}>
      <div
        className={cn(
          contactCopy,
          "flex min-h-[490px] flex-col justify-center max-[800px]:min-h-0",
        )}
      >
        <ContactEyebrow>Contact us</ContactEyebrow>
        <h1 className="max-w-[580px] text-[clamp(38px,5vw,64px)] leading-[.98] max-[520px]:text-[38px] font-sans font-semibold tracking-tight">
          Let&apos;s build something strong.
        </h1>
        <p className={contactLede}>
          Whether you&apos;re planning a residential project, commercial space,
          or looking for reliable WPC and PVC solutions, our team is ready to help.
        </p>
        <a className={contactOutline} href="#project-form">
          Start a conversation <ArrowRight size={16} />
        </a>
      </div>
      <div
        className="min-h-[490px] bg-[url('/assets/editorial/composite-interior.webp')] bg-cover bg-center max-[800px]:min-h-[250px]"
        role="img"
        aria-label="Living room with wall panels, built-in cabinetry and tall windows"
      />
    </section>
  );
}
