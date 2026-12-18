import { useState } from "react";
import { Image } from "@/components/ui/image";
import PageHeader from "@/components/site/PageHeader";
import Reveal from "@/components/site/Reveal";
import PillLink from "@/components/site/PillLink";
import ContactForm from "@/components/contact/ContactForm";
import { SERVICES } from "@/lib/services";
import { IMAGES } from "@/lib/images";

export default function Contact() {
  const param = new URLSearchParams(window.location.search).get("service");
  const key = param === "special_event" ? "special_appearance" : param;
  const initial = SERVICES.some((s) => s.key === key) ? key : null;
  const [sentTo, setSentTo] = useState(null);

  return (
    <>
      <PageHeader title="Book Chef Abbie" subtitle="Share a few details and I'll personally reply within two days to begin planning your menu." />
      <section className="max-w-7xl mx-auto px-5 md:px-8 pb-24 md:pb-32 grid md:grid-cols-12 gap-12 md:gap-16 items-start">
        <Reveal className="md:col-span-5 md:sticky md:top-28">
          <Image fittingType="fill" photoGrade={false} src={IMAGES.contactPortrait} alt="Chef Abbie" className="w-full aspect-[4/5] rounded-lg" />
        </Reveal>
        <Reveal delay={0.15} className="md:col-span-7">
          {sentTo ? (
            <div className="py-10">
              <h2 className="text-4xl md:text-5xl leading-tight">Thank you, {sentTo.split(" ")[0]}.</h2>
              <p className="text-sm text-muted-foreground leading-7 mt-4 max-w-md">Your note has arrived in my kitchen. I'll be in touch very soon. Bon appétit!</p>
              <PillLink to="/recipes" className="mt-8">Browse Recipes While You Wait</PillLink>
            </div>
          ) : (
            <>
              <h2 className="text-4xl md:text-5xl leading-tight">Tell Me About Your Occasion</h2>
              <p className="text-sm text-muted-foreground leading-7 mt-4 mb-10">Dinner for two, a garden party or a celebration for many. Every menu starts with a conversation.</p>
              <ContactForm initialService={initial} onSent={setSentTo} />
            </>
          )}
        </Reveal>
      </section>
    </>
  );
}