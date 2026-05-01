import { Quote } from "lucide-react";
import { Reveal } from "@/components/site/Reveal";
import { SmartImage } from "@/components/site/SmartImage";
import { PILLARS, TEAM_STRUCTURE, VALUES } from "@/data/about";
import bureau from "@/assets/team-bureau.jpg";
import bureau2 from "@/assets/team-bureau-2.jpg";
import employee from "@/assets/team-employee.jpg";
import director from "@/assets/director-portrait.jpg";

export const AboutImageBand = () => (
  <section aria-hidden>
    <div className="grid grid-cols-12 gap-px bg-border">
      <SmartImage
        src={bureau}
        alt="Bureau K&C Services"
        className="col-span-7 aspect-[16/10] w-full object-cover"
      />
      <SmartImage
        src={employee}
        alt="Membre de l'équipe K&C"
        className="col-span-5 aspect-[16/10] w-full object-cover"
      />
    </div>
  </section>
);

export const AboutPillars = () => (
  <section className="py-24 md:py-32">
    <div className="container-wide grid gap-12 lg:grid-cols-3">
      {PILLARS.map((b, i) => (
        <Reveal key={b.k} delay={i * 0.08}>
          <div className="border-t border-foreground pt-8">
            <p className="font-display text-sm uppercase tracking-[0.2em] text-primary">{b.k}</p>
            <p className="mt-6 font-display text-2xl leading-snug text-foreground">{b.t}</p>
          </div>
        </Reveal>
      ))}
    </div>
  </section>
);

export const AboutValues = () => (
  <section className="bg-surface py-24 md:py-32">
    <div className="container-wide">
      <Reveal>
        <p className="eyebrow">Nos valeurs</p>
        <h2 className="display-2 mt-6 max-w-2xl">Ce qui guide chacune de nos décisions.</h2>
      </Reveal>
      <div className="mt-16 grid gap-px bg-border md:grid-cols-5">
        {VALUES.map((v, i) => (
          <div key={v} className="bg-surface p-8">
            <p className="font-display text-4xl text-primary/20">
              {String(i + 1).padStart(2, "0")}
            </p>
            <h3 className="mt-6 font-display text-xl">{v}</h3>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export const AboutDirectorMessage = () => (
  <section className="py-24 md:py-32">
    <div className="container-wide grid gap-12 lg:grid-cols-12">
      <div className="lg:col-span-5">
        <Reveal>
          <div className="overflow-hidden rounded-sm">
            <SmartImage
              src={director}
              alt="Direction générale K&C Services"
              className="aspect-[4/5] w-full object-cover"
            />
          </div>
        </Reveal>
      </div>
      <div className="flex flex-col justify-center lg:col-span-7">
        <Reveal delay={0.1}>
          <Quote className="size-10 text-primary" />
          <blockquote className="mt-6 font-display text-3xl leading-snug text-balance md:text-4xl">
            "Chaque marque a une histoire puissante. Notre mission est de la rendre visible,
            impactante et inoubliable."
          </blockquote>
          <div className="mt-8">
            <p className="font-medium text-foreground">Direction Générale</p>
            <p className="text-sm text-muted-foreground">Fondateur — K&C Services</p>
          </div>
        </Reveal>
      </div>
    </div>
  </section>
);

export const AboutTeam = () => (
  <section className="bg-ink py-24 text-white md:py-32">
    <div className="container-wide">
      <Reveal>
        <p className="eyebrow !text-white/60 before:!bg-white/40">L'organisation</p>
        <h2 className="display-2 mt-6 max-w-2xl text-white">
          Une équipe pluridisciplinaire structurée pour livrer.
        </h2>
      </Reveal>
      <div className="mt-16 grid gap-10 md:grid-cols-4">
        {TEAM_STRUCTURE.map((c, i) => (
          <Reveal key={c.p} delay={i * 0.05}>
            <div className="border-t border-white/30 pt-6">
              <p className="text-xs uppercase tracking-[0.2em] text-white/60">{c.p}</p>
              <ul className="mt-6 space-y-3">
                {c.roles.map((r) => (
                  <li key={r} className="text-white/90">{r}</li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);

export const AboutSecondaryImage = () => (
  <section aria-hidden>
    <SmartImage
      src={bureau2}
      alt="Espace de travail K&C Services"
      className="aspect-[21/9] w-full object-cover"
    />
  </section>
);
