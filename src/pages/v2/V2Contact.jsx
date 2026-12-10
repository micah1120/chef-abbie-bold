import { useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { CalendarDays } from "lucide-react";
import ContactForm from "@/components/contact/ContactForm";
import Reveal from "@/components/site/Reveal";
import { SERVICES } from "@/lib/services";
import V2Watermark from "@/components/v2/V2Watermark";
import { Image } from "@/components/ui/image";
import { IMAGES } from "@/lib/images";

const MOBILE_PHOTO = IMAGES.abbieBuffet;

export default function V2Contact() {
  const param = new URLSearchParams(window.location.search).get("service");
  const initial =
    SERVICES.some((s) => s.key === param) || param === "special_event" ? param : null;
  const [sentTo, setSentTo] = useState(null);

  return (
    <div className="lg:grid lg:h-[100dvh] lg:grid-cols-2 lg:overflow-hidden">
      <section className="flex flex-col bg-primary text-primary-foreground">
        <div className="hidden w-full shrink-0 overflow-hidden lg:block lg:h-[calc(75dvh-100px)]">
          <Image fittingType="fill" photoGrade={false} src={IMAGES.abbieContact} alt="Chef Abbie's catering table" className="h-full w-full" />
        </div>
        <div className="flex min-h-[calc(16rem+50px)] flex-1 flex-col justify-start px-5 pb-[82px] pt-[65px] lg:min-h-0 lg:h-[calc(25dvh+100px)] lg:flex-none lg:justify-center lg:px-10 lg:pb-0 lg:pt-0">
          <CalendarDays className="h-9 w-9 shrink-0 text-white lg:h-12 lg:w-12" strokeWidth={1.75} />
          <p className="font-label mt-2 text-white">Contact</p>
          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="mt-4 max-w-full font-body text-[18vw] font-bold uppercase leading-[0.88] tracking-tight text-white lg:text-[clamp(2.5rem,10vw,4.5rem)]"
          >
            Book Chef Abbie<span>.</span>
          </motion.h1>
          <div className="mt-4 h-2 w-24 shrink-0 bg-primary" />
        </div>
      </section>
      <div className="w-full overflow-hidden bg-card px-5 pb-3 pt-6 lg:hidden">
        <Image
          fittingType="fill"
          photoGrade={false}
          src={MOBILE_PHOTO}
          alt="Chef Abbie behind a buffet of canapés and a charcuterie platter"
          focalPointX={0.5}
          focalPointY={0.35}
          originWidth={1200}
          originHeight={1500}
          className="w-full aspect-[4/5] max-h-[70vh]"
        />
      </div>
      <section className="relative isolate overflow-hidden bg-background px-5 pb-16 pt-6 lg:min-h-0 lg:overflow-y-auto lg:px-10 lg:pt-16">
        <V2Watermark opacity={0.035} />
        {sentTo ? (
          <Reveal className="relative z-10 mx-auto max-w-xl py-5 lg:py-6">
            <h2 className="font-body text-4xl font-bold uppercase leading-[0.95] tracking-tight text-primary lg:text-6xl">Thank you, {sentTo.split(" ")[0]}.</h2>
            <p className="mt-5 max-w-md text-lg">Your note has arrived in my kitchen. I'll be in touch very soon. Bon appétit!</p>
            <Link to="/" className="mt-8 inline-flex bg-primary px-8 py-4 text-sm font-bold uppercase tracking-[0.2em] text-primary-foreground hover:bg-primary/90 hover:text-primary-foreground">Back to Home</Link>
          </Reveal>
        ) : (
          <div className="relative z-10 mx-auto max-w-xl py-5 lg:max-w-none lg:py-7">
            <Reveal>
              <h2 className="font-body text-3xl font-bold uppercase leading-[0.95] tracking-tight text-primary lg:text-4xl">
                Tell Me About Your Occasion
              </h2>
              <p className="mb-10 mt-4 text-lg leading-relaxed text-muted-foreground">
                Dinner for two, a garden party or a celebration for many. Every menu starts with a conversation.
              </p>
            </Reveal>
            <Reveal delay={0.08}>
              <ContactForm initialService={initial} onSent={setSentTo} />
            </Reveal>
          </div>
        )}
      </section>
    </div>
  );
}