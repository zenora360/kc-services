import { Link } from "react-router-dom";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { NAV_ITEMS } from "@/data/navigation";
import { SITE } from "@/data/site";
import { externalLinkProps } from "@/lib/security";
import logo from "@/assets/logo-kc.png";

const EXPERTISES = [
  "Stratégie marketing",
  "Production audiovisuelle",
  "Branding",
  "Community management",
  "Couverture événementielle",
] as const;

export const Footer = () => (
  <footer className="bg-ink text-ink-foreground">
    <div className="container-wide py-20">
      <div className="grid gap-16 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <h2 className="display-2 max-w-md text-balance text-white">
            Donnez vie à vos idées.
          </h2>
          <p className="mt-6 max-w-md text-white/60">
            Parlons de votre prochain projet. Devis sous 24 h.
          </p>
          <Link
            to="/contact"
            className="mt-8 inline-flex items-center gap-3 border-b border-white/40 pb-1 text-base font-medium text-white transition-all hover:border-white"
          >
            Démarrer un projet <ArrowUpRight className="size-4" />
          </Link>
        </div>

        <div className="grid gap-10 sm:grid-cols-3 lg:col-span-7">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-white/40">Navigation</p>
            <ul className="mt-5 space-y-3 text-sm">
              {NAV_ITEMS.map((item) => (
                <li key={item.to}>
                  <Link to={item.to} className="text-white/80 transition-colors hover:text-white">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-white/40">Expertises</p>
            <ul className="mt-5 space-y-3 text-sm text-white/80">
              {EXPERTISES.map((e) => <li key={e}>{e}</li>)}
            </ul>
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-white/40">Contact</p>
            <ul className="mt-5 space-y-3 text-sm text-white/80">
              <li className="flex gap-3">
                <MapPin className="mt-0.5 size-4 shrink-0 text-white/50" aria-hidden />
                {SITE.city}
              </li>
              <li className="flex gap-3">
                <Phone className="mt-0.5 size-4 shrink-0 text-white/50" aria-hidden />
                <a href={`tel:${SITE.phoneE164}`} className="hover:text-white transition-colors">
                  {SITE.phoneDisplay}
                </a>
              </li>
              <li className="flex gap-3">
                <Mail className="mt-0.5 size-4 shrink-0 text-white/50" aria-hidden />
                <a
                  href={`mailto:${SITE.email}`}
                  className="hover:text-white transition-colors break-all"
                >
                  {SITE.email}
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="mt-20 flex flex-col items-start justify-between gap-6 border-t border-white/10 pt-8 sm:flex-row sm:items-center">
        <div className="flex items-center gap-3">
          <img
            src={logo}
            alt="K&C Services"
            className="h-7 w-auto brightness-0 invert"
            width={110}
            height={28}
          />
          <span className="text-xs text-white/50">
            © {new Date().getFullYear()} {SITE.name}. Tous droits réservés.
          </span>
        </div>
        <p className="text-xs text-white/40">
          Agence stratégique — Marketing & Production audiovisuelle
        </p>
      </div>

      <div className="mt-6 flex justify-end border-t border-white/5 pt-6">
        <p className="text-xs text-white/40">
          Designed & developped by{" "}
          <a
            href="https://barthez-kenwou.dev"
            {...externalLinkProps}
            className="font-medium text-white/70 underline decoration-white/20 underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
          >
            Barthez Kenwou
          </a>
        </p>
      </div>
    </div>
  </footer>
);
