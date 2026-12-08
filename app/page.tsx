import React from "react";
import type { Metadata } from "next";
import ScrollReveal from "./components/ScrollReveal";
import QuoteForm from "./components/QuoteForm";
import HomeNav from "./components/HomeNav";

export const metadata: Metadata = {
  title: "Taiga Pura Vida Coffee | Specialty Coffee Catering | Charlottesville, VA",
  description:
    "Farm-to-cup specialty coffee catering for corporate events, weddings, and celebrations in Charlottesville, VA and beyond. Espresso bars at your event, plus whole bean coffee, bottled cold brew, and iced lattes by email order, imported directly from the farms in Costa Rica.",
};

const btnStyle: React.CSSProperties = {
  fontFamily: "var(--font-button)",
  fontWeight: 700,
  fontSize: "var(--font-button-size)",
  textTransform: "uppercase",
  letterSpacing: "var(--font-button-letter-spacing)",
};

const navStyle: React.CSSProperties = {
  fontFamily: "var(--font-navigation)",
  fontWeight: 700,
  fontSize: "var(--font-navigation-size)",
  letterSpacing: "var(--font-navigation-letter-spacing)",
  textTransform: "uppercase",
};

export default function Home() {
  return (
    <div className="min-h-screen bg-[#FAF6F0]">
      <HomeNav />
      <main>
        <Hero />
        <Services />
        <WhatWeBring />
        <PhotoStrip />
        <CorporateEvents />
        <AboutTeaser />
        <QuoteSection />
      </main>
      <SiteFooter />
    </div>
  );
}

/* ── Hero ── */

function Hero() {
  return (
    <section className="relative bg-[#2B1608] flex flex-col justify-center overflow-hidden h-[calc(100vh-60px)] sm:h-[calc(100vh-76px)]">
      {/* Branded cup — right side, desktop only */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/img-cup-branded.jpg"
        srcSet="/r/img-cup-branded-360.webp 360w, /r/img-cup-branded-480.webp 480w, /r/img-cup-branded-640.webp 640w, /r/img-cup-branded-800.webp 800w, /r/img-cup-branded-1000.webp 1000w, /r/img-cup-branded-1200.webp 1200w"
        sizes="(min-width: 1024px) 824px, (min-width: 640px) 824px, (min-width: 480px) 824px, 824px"
        loading="lazy"
        decoding="async"
        alt=""
        aria-hidden="true"
        className="absolute right-0 top-0 h-full w-[45%] object-cover object-center hidden sm:block pointer-events-none select-none"
      />
      {/* Gradient fade from dark left into the photo */}
      <div className="absolute right-0 top-0 h-full w-[50%] hidden sm:block pointer-events-none"
        style={{ background: "linear-gradient(to right, #2B1608 0%, #2B1608 20%, transparent 70%)" }} />

      {/* Jaguar watermark — mobile only, natural aspect ratio */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/r/logo-mark-black-480.webp" width={480} height={286} loading="lazy" decoding="async"
        alt=""
        aria-hidden="true"
        className="absolute right-4 bottom-4 brightness-0 invert pointer-events-none select-none sm:hidden"
        style={{ width: "38vw", opacity: 0.08 }}
      />

      <div className="relative z-10 max-w-6xl mx-auto w-full px-5 sm:px-12 page-enter">
        <p className="text-[#C4622D] text-[10px] sm:text-xs tracking-[0.35em] max-[380px]:tracking-[0.2em] uppercase mb-5 sm:mb-6">
          Charlottesville, VA · Coffee Catering
        </p>

        <h1 className="text-[#EDD9B8] leading-none text-5xl sm:text-6xl lg:text-7xl mb-5 sm:mb-6">
          Farm-to-Cup<br />Coffee<br />Catering.
        </h1>

        <p className="text-[#EDD9B8]/50 text-base sm:text-lg leading-7 max-w-lg mb-7 sm:mb-8 font-light">
          Specialty espresso bars and full-service coffee setups for corporate events, weddings, and celebrations.
        </p>

        <div className="flex flex-wrap gap-3 sm:gap-4">
          <a
            href="#quote"
            className="bg-[#C4622D] text-white px-7 sm:px-9 py-3.5 sm:py-4 rounded-full sweep-btn"
            style={{ ...btnStyle, "--sweep-bg": "#E07832" } as React.CSSProperties}
          >
            Get a Quote
          </a>
          <a
            href="#about"
            className="border border-[#EDD9B8]/25 text-[#EDD9B8] px-7 sm:px-9 py-3.5 sm:py-4 rounded-full sweep-btn"
            style={{ ...btnStyle, "--sweep-bg": "rgba(255,255,255,0.07)" } as React.CSSProperties}
          >
            Our Story
          </a>
        </div>
      </div>
    </section>
  );
}

/* ── Services ── */

const services = [
  {
    number: "01",
    icon: "/r/icon-latte.webp",
    title: "Coffee Catering",
    body: "From intimate office gatherings to large corporate events, we bring a full-service espresso bar, trained baristas, and specialty-grade beans, all in one booking.",
  },
  {
    number: "02",
    icon: "/r/icon-iced-coffee.webp",
    title: "Espresso Bar",
    body: "Hand-crafted drinks made to order. Cortados, lattes, cappuccinos. Elevated, personalized, and made with care for every guest in line.",
  },
  {
    number: "03",
    icon: "/r/icon-cold-brew.webp",
    title: "Cold Brew",
    body: "Slow-steeped in-house with our Costa Rican single-origin beans and served straight and dark, no cream, no foam. Bottled and available by email order, alongside our iced lattes and whole bean coffee.",
  },
  {
    number: "04",
    icon: "/r/icon-drip-coffee.webp",
    title: "Drip Coffee",
    body: "Cafe chorreado, Costa Rican drip coffee. Fully black, no foam, brewed from the beans we import directly from the farms.",
  },
];

function Services() {
  return (
    <section id="services" className="bg-[#FAF6F0] py-20 sm:py-32">
      <div className="max-w-6xl mx-auto px-5 sm:px-12">
        <ScrollReveal>
          <div className="mb-14 sm:mb-16">
            <p className="text-[#C4622D] text-[10px] sm:text-xs tracking-[0.35em] uppercase mb-4 sm:mb-5">
              What We Offer
            </p>
            <h2 className="text-[#2B1608] text-4xl sm:text-5xl leading-tight">
              Every event deserves<br className="hidden sm:block" /> exceptional coffee.
            </h2>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-6">
          {services.map((s, i) => (
            <ScrollReveal key={s.title} delay={i * 80}>
              <div className="bg-white border border-[#EDD9B8]/60 rounded-2xl p-7 sm:p-10 h-full flex flex-col">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={s.icon} alt="" aria-hidden="true" width={256} height={256} loading="lazy" decoding="async" className="w-16 h-16 object-contain mb-5 select-none" />
                <p className="text-[#C4622D] text-[10px] tracking-[0.3em] uppercase mb-3">{s.number}</p>
                <h3 className="text-[#2B1608] text-2xl sm:text-3xl mb-3">{s.title}</h3>
                <p className="text-[#5C2D0E]/60 text-sm leading-6 font-light">{s.body}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── What We Bring ── */

const whatWeBringCategories = [
  "Specialty Espresso Bar",
  "Custom Signature Drinks",
  "Branded Event Experiences",
  "Costa Rican Coffee Origin",
];

function WhatWeBring() {
  return (
    <section className="bg-[#2B1608] py-20 sm:py-32">
      <div className="max-w-6xl mx-auto px-5 sm:px-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-10 sm:gap-16 items-center">

          <ScrollReveal>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/photo-cart-front.jpg"
              srcSet="/r/photo-cart-front-360.webp 360w, /r/photo-cart-front-480.webp 480w, /r/photo-cart-front-640.webp 640w, /r/photo-cart-front-800.webp 800w, /r/photo-cart-front-1000.webp 1000w, /r/photo-cart-front-1066.webp 1066w"
              sizes="(min-width: 1024px) 550px, (min-width: 640px) 422px, (min-width: 480px) 594px, 385px"
              loading="lazy"
              decoding="async"
              alt="Taiga branded coffee cart at an event with branded espresso cups"
              className="rounded-2xl w-full object-cover"
              style={{ aspectRatio: "4/5", objectPosition: "center", maxHeight: "560px" }}
            />
          </ScrollReveal>

          <ScrollReveal delay={150}>
            <div>
              <p className="text-[#C4622D] text-[10px] sm:text-xs tracking-[0.35em] uppercase mb-6">
                What We Bring
              </p>
              <h2 className="text-[#EDD9B8] leading-tight text-4xl sm:text-5xl mb-6">
                A full specialty<br />bar experience,<br />custom to your event.
              </h2>
              <p className="text-[#EDD9B8]/50 text-base leading-7 font-light mb-8">
                We bring a complete specialty espresso bar to your event, with custom menus designed around your occasion and every bean imported directly from coffee farms owned by friends and family back home in Costa Rica.
              </p>

              <ul className="space-y-3.5 mb-10">
                {whatWeBringCategories.map((cat) => (
                  <li key={cat} className="flex items-center gap-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#C4622D] shrink-0" aria-hidden="true" />
                    <span className="text-[#EDD9B8]/70 text-sm font-light">{cat}</span>
                  </li>
                ))}
              </ul>

              <a
                href="#quote"
                className="inline-flex items-center bg-[#C4622D] text-white px-7 py-3.5 rounded-full sweep-btn"
                style={{ ...btnStyle, "--sweep-bg": "#E07832" } as React.CSSProperties}
              >
                Request a Custom Quote
              </a>
            </div>
          </ScrollReveal>

        </div>
      </div>
    </section>
  );
}

/* ── Photo strip ── */

function PhotoStrip() {
  return (
    <section className="bg-[#FAF6F0] pt-12 sm:pt-20">
      <div className="max-w-6xl mx-auto px-5 sm:px-12">
        <ScrollReveal>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/photo-machine-cups.jpg"
              srcSet="/r/photo-machine-cups-360.webp 360w, /r/photo-machine-cups-480.webp 480w, /r/photo-machine-cups-640.webp 640w, /r/photo-machine-cups-800.webp 800w, /r/photo-machine-cups-1000.webp 1000w"
              sizes="(min-width: 1024px) 379px, (min-width: 640px) 293px, (min-width: 480px) 290px, 186px"
              loading="lazy"
              decoding="async"
              alt="Taiga espresso machine and branded cups at the coffee cart"
              className="rounded-2xl w-full object-cover"
              style={{ aspectRatio: "3/4", objectPosition: "center", maxHeight: "320px" }}
            />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/photo-chorreado.jpg"
              srcSet="/r/photo-chorreado-360.webp 360w, /r/photo-chorreado-480.webp 480w, /r/photo-chorreado-640.webp 640w, /r/photo-chorreado-682.webp 682w"
              sizes="(min-width: 1024px) 379px, (min-width: 640px) 293px, (min-width: 480px) 290px, 186px"
              loading="lazy"
              decoding="async"
              alt="Cafe chorreado, Costa Rican pour-over coffee, served black alongside a bag of Taiga specialty coffee"
              className="rounded-2xl w-full object-cover mt-8"
              style={{ aspectRatio: "3/4", objectPosition: "center", maxHeight: "320px" }}
            />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/photo-event-grinder-espresso-machine.webp"
              srcSet="/r/photo-event-grinder-espresso-machine-360.webp 360w, /r/photo-event-grinder-espresso-machine-480.webp 480w, /r/photo-event-grinder-espresso-machine-640.webp 640w, /r/photo-event-grinder-espresso-machine-800.webp 800w, /r/photo-event-grinder-espresso-machine-1000.webp 1000w, /r/photo-event-grinder-espresso-machine-1200.webp 1200w"
              sizes="(min-width: 1024px) 379px, (min-width: 640px) 353px, (min-width: 480px) 353px, 353px"
              width={1400}
              height={1269}
              loading="lazy"
              decoding="async"
              alt="Coffee grinder full of beans next to a red espresso machine on the Taiga cart"
              className="rounded-2xl w-full object-cover hidden sm:block"
              style={{ aspectRatio: "3/4", objectPosition: "center", maxHeight: "320px" }}
            />
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}

/* ── Corporate Events ── */

function CorporateEvents() {
  return (
    <section className="bg-[#FAF6F0] pt-14 pb-20 sm:pt-20 sm:pb-32">
      <div className="max-w-6xl mx-auto px-5 sm:px-12">

        <ScrollReveal>
          <div className="mb-14 sm:mb-16">
            <p className="text-[#C4622D] text-[10px] sm:text-xs tracking-[0.35em] uppercase mb-4 sm:mb-5">
              Corporate Events
            </p>
            <h2 className="text-[#2B1608] text-4xl sm:text-5xl leading-tight">
              Bring the café<br className="hidden sm:block" /> to your office.
            </h2>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-6 gap-3 sm:gap-4">
          {/* Row 1 — three portrait shots */}
          <ScrollReveal delay={0} className="col-span-6 sm:col-span-2">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/photo-cart-front.jpg"
              srcSet="/r/photo-cart-front-360.webp 360w, /r/photo-cart-front-480.webp 480w, /r/photo-cart-front-640.webp 640w, /r/photo-cart-front-800.webp 800w, /r/photo-cart-front-1000.webp 1000w, /r/photo-cart-front-1066.webp 1066w"
              sizes="(min-width: 1024px) 379px, (min-width: 640px) 293px, (min-width: 480px) 594px, 385px"
              loading="lazy"
              decoding="async"
              alt="Taiga branded coffee cart with La Marzocco espresso machine at a corporate venue"
              className="rounded-2xl w-full object-cover"
              style={{ aspectRatio: "3/4", objectPosition: "center", maxHeight: "400px" }}
            />
          </ScrollReveal>
          <ScrollReveal delay={80} className="col-span-6 sm:col-span-2">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/photo-espresso-pull.jpg"
              srcSet="/r/photo-espresso-pull-360.webp 360w, /r/photo-espresso-pull-480.webp 480w, /r/photo-espresso-pull-640.webp 640w, /r/photo-espresso-pull-800.webp 800w, /r/photo-espresso-pull-1000.webp 1000w, /r/photo-espresso-pull-1066.webp 1066w"
              sizes="(min-width: 1024px) 379px, (min-width: 640px) 293px, (min-width: 480px) 594px, 385px"
              loading="lazy"
              decoding="async"
              alt="Espresso being pulled into a Taiga branded cup"
              className="rounded-2xl w-full object-cover sm:mt-10"
              style={{ aspectRatio: "3/4", objectPosition: "center", maxHeight: "400px" }}
            />
          </ScrollReveal>
          <ScrollReveal delay={160} className="col-span-6 sm:col-span-2">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/photo-barista-cart.jpg"
              srcSet="/r/photo-barista-cart-360.webp 360w, /r/photo-barista-cart-480.webp 480w, /r/photo-barista-cart-640.webp 640w, /r/photo-barista-cart-800.webp 800w, /r/photo-barista-cart-1000.webp 1000w, /r/photo-barista-cart-1066.webp 1066w"
              sizes="(min-width: 1024px) 379px, (min-width: 640px) 293px, (min-width: 480px) 594px, 385px"
              loading="lazy"
              decoding="async"
              alt="Taiga barista preparing drinks at the coffee cart"
              className="rounded-2xl w-full object-cover"
              style={{ aspectRatio: "3/4", objectPosition: "center top", maxHeight: "400px" }}
            />
          </ScrollReveal>
          {/* Row 2 — two landscape shots */}
          <ScrollReveal delay={60} className="col-span-6 sm:col-span-3">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/photo-service-moment.jpg"
              srcSet="/r/photo-service-moment-360.webp 360w, /r/photo-service-moment-480.webp 480w, /r/photo-service-moment-640.webp 640w, /r/photo-service-moment-800.webp 800w, /r/photo-service-moment-1000.webp 1000w, /r/photo-service-moment-1200.webp 1200w"
              sizes="(min-width: 1024px) 577px, (min-width: 640px) 504px, (min-width: 480px) 594px, 434px"
              loading="lazy"
              decoding="async"
              alt="Barista handing a Taiga cup to a guest at a corporate event"
              className="rounded-2xl w-full object-cover"
              style={{ aspectRatio: "4/3", objectPosition: "center", maxHeight: "340px" }}
            />
          </ScrollReveal>
          <ScrollReveal delay={140} className="col-span-6 sm:col-span-3">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/photo-cart-wide.jpg"
              srcSet="/r/photo-cart-wide-360.webp 360w, /r/photo-cart-wide-480.webp 480w, /r/photo-cart-wide-640.webp 640w, /r/photo-cart-wide-800.webp 800w, /r/photo-cart-wide-1000.webp 1000w, /r/photo-cart-wide-1200.webp 1200w"
              sizes="(min-width: 1024px) 577px, (min-width: 640px) 504px, (min-width: 480px) 594px, 434px"
              loading="lazy"
              decoding="async"
              alt="Full Taiga coffee cart setup with barista and guest at a corporate venue"
              className="rounded-2xl w-full object-cover"
              style={{ aspectRatio: "4/3", objectPosition: "center", maxHeight: "340px" }}
            />
          </ScrollReveal>
        </div>

        <ScrollReveal delay={80}>
          <div className="mt-12 sm:mt-16 flex flex-col sm:flex-row sm:items-end justify-between gap-6">
            <p className="text-[#5C2D0E]/60 text-base leading-7 font-light max-w-lg">
              Our mobile espresso cart arrives fully equipped with specialty-grade beans, a trained barista, and our signature La Marzocco machine. No venue sourcing, no coffee hassle, just an elevated experience for your team or guests.
            </p>
            <a
              href="#quote"
              className="shrink-0 inline-flex items-center bg-[#C4622D] text-white px-7 py-3.5 rounded-full sweep-btn"
              style={{ ...btnStyle, "--sweep-bg": "#E07832" } as React.CSSProperties}
            >
              Get a Quote
            </a>
          </div>
        </ScrollReveal>

      </div>
    </section>
  );
}

/* ── About teaser ── */

function AboutTeaser() {
  return (
    <section id="about" className="bg-white py-20 sm:py-32">
      <div className="max-w-6xl mx-auto px-5 sm:px-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-10 sm:gap-16 items-center">

          <ScrollReveal>
            <div>
              <p className="text-[#C4622D] text-[10px] sm:text-xs tracking-[0.35em] uppercase mb-6">
                Our Roots
              </p>
              <h2 className="text-[#2B1608] text-4xl sm:text-5xl leading-tight mb-6">
                Imported directly<br />from Costa Rica&apos;s<br />coffee farms.
              </h2>
              <p className="text-[#5C2D0E]/65 text-base leading-7 font-light mb-5">
                We import our coffee directly from coffee farms owned by friends and family back home in Costa Rica. What begins as a relationship between family and farmers becomes the coffee your guests remember.
              </p>
              <p className="text-[#5C2D0E]/65 text-base leading-7 font-light mb-10">
                Taiga Pura Vida Coffee brings the warmth of Costa Rican pura vida and the precision of specialty craft to Charlottesville, VA and beyond.
              </p>
              <a
                href="#quote"
                className="inline-flex items-center bg-[#2B1608] text-[#EDD9B8] px-7 py-3.5 rounded-full sweep-btn"
                style={{ ...btnStyle, "--sweep-bg": "#5C2D0E" } as React.CSSProperties}
              >
                Work With Us
              </a>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={150}>
            <div className="relative">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/photo-event-cart-storefront.webp"
                srcSet="/r/photo-event-cart-storefront-360.webp 360w, /r/photo-event-cart-storefront-480.webp 480w, /r/photo-event-cart-storefront-640.webp 640w, /r/photo-event-cart-storefront-800.webp 800w, /r/photo-event-cart-storefront-1000.webp 1000w, /r/photo-event-cart-storefront-1152.webp 1152w"
                sizes="(min-width: 1024px) 550px, (min-width: 640px) 422px, (min-width: 480px) 594px, 385px"
                width={1152}
                height={1400}
                loading="lazy"
                decoding="async"
                alt="Taiga coffee cart with a red espresso machine and grinder set up outside a storefront"
                className="rounded-2xl w-full object-cover object-bottom"
                style={{ aspectRatio: "1/1", maxHeight: "480px" }}
              />
              {/* Floating inset photo */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/photo-event-drink-handoff-inset.webp"
                srcSet="/r/photo-event-drink-handoff-inset-360.webp 360w, /r/photo-event-drink-handoff-inset-480.webp 480w, /r/photo-event-drink-handoff-inset-640.webp 640w, /r/photo-event-drink-handoff-inset-800.webp 800w"
                sizes="(min-width: 1024px) 220px, (min-width: 640px) 169px, (min-width: 480px) 238px, 154px"
                width={800}
                height={800}
                loading="lazy"
                decoding="async"
                alt="Taiga barista handing an iced coffee to a guest at the cart"
                className="absolute -bottom-6 -left-2 sm:-left-8 w-2/5 rounded-xl object-cover border-4 border-white shadow-lg"
                style={{ aspectRatio: "1" }}
              />
            </div>
          </ScrollReveal>

        </div>
      </div>
    </section>
  );
}

/* ── Quote section ── */

function QuoteSection() {
  return (
    <section id="quote" className="bg-[#2B1608] py-20 sm:py-32">
      <div className="max-w-6xl mx-auto px-5 sm:px-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-10 sm:gap-16 items-start">

          <ScrollReveal>
            <div>
              <p className="text-[#C4622D] text-[10px] sm:text-xs tracking-[0.35em] uppercase mb-6">
                Get a Quote
              </p>
              <h2 className="text-[#EDD9B8] text-4xl sm:text-5xl leading-tight mb-5">
                Let&apos;s plan<br />your event.
              </h2>
              <p className="text-[#EDD9B8]/45 text-base leading-7 font-light mb-10">
                Tell us about your event and we&apos;ll respond within 24 hours with a custom quote.
              </p>
              <ul className="space-y-3.5">
                {[
                  "Weddings & private celebrations",
                  "Corporate events & office setups",
                  "Markets, pop-ups & festivals",
                ].map((item) => (
                  <li key={item} className="flex items-center gap-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#C4622D] shrink-0" aria-hidden="true" />
                    <span className="text-[#EDD9B8]/55 text-sm font-light">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={150}>
            <div className="bg-[#FAF6F0] rounded-2xl p-6 sm:p-8">
              <QuoteForm />
            </div>
          </ScrollReveal>

        </div>
      </div>
    </section>
  );
}

/* ── Footer ── */

function SiteFooter() {
  const linkCls =
    "text-[#EDD9B8]/45 hover:text-[#EDD9B8] text-[10px] tracking-[0.2em] uppercase transition-colors inline-block py-3 -my-3";

  return (
    <footer className="bg-[#2B1608] border-t border-[#EDD9B8]/10 py-12 sm:py-16">
      <div className="max-w-6xl mx-auto px-5 sm:px-12">

        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-8 mb-10">
          <div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/r/logo-horizontal-400.webp" width={400} height={144}
              alt="Taiga Pura Vida Coffee"
              className="h-7 object-contain brightness-0 invert opacity-70 mb-3"
              style={{ width: "auto" }}
            />
            <p className="text-[#EDD9B8]/30 text-[10px] tracking-[0.25em] uppercase">
              Directly From the Farm to Your Cup
            </p>
          </div>

          <nav className="flex flex-wrap gap-5 sm:gap-8" aria-label="Footer navigation">
            <a href="#about" className={linkCls} style={navStyle}>About</a>
            <a href="#services" className={linkCls} style={navStyle}>Services</a>
            <a href="#quote" className={linkCls} style={navStyle}>Get a Quote</a>
            <a
              href="https://www.instagram.com/taiga_puravidacoffee/"
              target="_blank"
              rel="noopener noreferrer"
              className={linkCls}
              style={navStyle}
            >
              Instagram
            </a>
          </nav>
        </div>

        <div className="border-t border-[#EDD9B8]/10 pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
          <p className="text-[#EDD9B8]/20 text-xs">
            © 2026 Taiga Pura Vida Coffee · Charlottesville, VA
          </p>
          {/* TODO: update email once Zoho is set up */}
          <a
            href="mailto:info@taigapuravidacoffee.com"
            className="text-[#EDD9B8]/20 hover:text-[#EDD9B8]/50 text-xs transition-colors inline-block py-3 -my-3"
          >
            info@taigapuravidacoffee.com
          </a>
        </div>

      </div>
    </footer>
  );
}
