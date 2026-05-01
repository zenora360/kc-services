import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/site/Reveal";
import { SmartImage } from "@/components/site/SmartImage";
import { PROJECTS, type ProjectEntry } from "@/data/projects";
import { RESULT_STATS } from "@/data/home";

export const RealisationsHero = () => (
  <section className="bg-ink pb-20 pt-40 text-white md:pb-28 md:pt-48">
    <div className="container-wide">
      <Reveal>
        <p className="eyebrow !text-white/60 before:!bg-white/40">Réalisations</p>
        <h1 className="display-1 mt-6 max-w-4xl text-balance text-white">
          Nous ne créons pas du contenu.{" "}
          <span className="italic text-white/70">Nous créons de l'impact.</span>
        </h1>
      </Reveal>
      <Reveal delay={0.1}>
        <p className="mt-8 max-w-2xl text-lg text-white/70">
          Une sélection de projets récents — chacun pensé pour servir un objectif business
          précis et délivrer des résultats mesurables.
        </p>
      </Reveal>
    </div>
  </section>
);

const ProjectArticle = ({ p }: { p: ProjectEntry }) => (
  <article className="group">
    <div className="overflow-hidden rounded-sm">
      <SmartImage
        src={p.img}
        alt={p.title}
        className="aspect-[4/3] w-full object-cover transition-transform duration-[1200ms] group-hover:scale-105"
      />
    </div>
    <div className="mt-6 flex items-start justify-between gap-6">
      <div>
        <p className="text-xs uppercase tracking-[0.2em] text-primary">{p.tag}</p>
        <h3 className="mt-3 font-display text-2xl text-foreground md:text-3xl">{p.title}</h3>
        <p className="mt-2 text-sm text-muted-foreground">Client — {p.client}</p>
      </div>
      <ArrowUpRight className="mt-2 size-6 shrink-0 text-foreground/30 transition-all group-hover:rotate-45 group-hover:text-foreground" />
    </div>
    <p className="mt-4 border-t border-border pt-4 text-sm text-foreground/80">
      <span className="font-medium">Résultat :</span> {p.res}
    </p>
  </article>
);

export const RealisationsGrid = () => (
  <section className="py-20 md:py-28">
    <div className="container-wide">
      <div className="grid gap-x-8 gap-y-20 md:grid-cols-2">
        {PROJECTS.map((p, i) => (
          <Reveal
            key={p.title}
            delay={(i % 2) * 0.1}
            className={i % 2 === 1 ? "md:mt-24" : ""}
          >
            <ProjectArticle p={p} />
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);

export const RealisationsResults = () => (
  <section className="bg-surface py-20 md:py-28">
    <div className="container-wide">
      <Reveal>
        <p className="eyebrow">Résultats agrégés</p>
        <h2 className="display-3 mt-6 max-w-3xl">
          La performance n'est pas une promesse. C'est notre standard.
        </h2>
      </Reveal>
      <div className="mt-12 grid grid-cols-2 gap-px bg-border md:grid-cols-4">
        {RESULT_STATS.map(([n, l]) => (
          <div key={l} className="bg-surface p-8">
            <p className="font-display text-4xl text-foreground md:text-5xl">{n}</p>
            <p className="mt-3 text-xs uppercase tracking-widest text-muted-foreground">{l}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export const RealisationsCta = () => (
  <section className="bg-primary py-20 text-primary-foreground md:py-28">
    <div className="container-wide flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
      <h2 className="display-3 max-w-2xl text-white">Votre projet sera le prochain.</h2>
      <Button asChild size="lg" className="bg-white text-primary hover:bg-white/90">
        <Link to="/contact">
          Démarrer maintenant <ArrowRight className="size-4" />
        </Link>
      </Button>
    </div>
  </section>
);
