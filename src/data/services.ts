import { Calendar, Megaphone, Video, type LucideIcon } from "lucide-react";
import strategy from "@/assets/strategy-meeting.jpg";
import editing from "@/assets/video-editing.jpg";
import event from "@/assets/event-coverage.jpg";

export interface ServiceEntry {
  icon: LucideIcon;
  eyebrow: string;
  title: string;
  img: string;
  pitch: string;
  items: readonly string[];
}

export const SERVICES: readonly ServiceEntry[] = [
  {
    icon: Megaphone,
    eyebrow: "01 — Marketing & Communication",
    title: "Stratégies pour attirer, engager et convertir.",
    img: strategy,
    pitch:
      "Nous concevons des stratégies marketing alignées sur vos objectifs business, et les exécutons avec rigueur sur l'ensemble des canaux digitaux.",
    items: [
      "Audit marketing & positionnement",
      "Stratégie digitale & plan de contenu",
      "Gestion réseaux sociaux",
      "Création de contenu (visuel, vidéo, copy)",
      "Campagnes publicitaires Meta & Google",
      "Branding & identité visuelle",
    ],
  },
  {
    icon: Video,
    eyebrow: "02 — Production audiovisuelle",
    title: "Du contenu qui capte l'attention dès la première seconde.",
    img: editing,
    pitch:
      "De la pré-production à la livraison finale, nous produisons des contenus vidéo professionnels qui valorisent votre marque et engagent vos audiences.",
    items: [
      "Spots publicitaires TV & web",
      "Vidéos corporate & institutionnelles",
      "Interviews & témoignages clients",
      "Clips promotionnels",
      "Motion design & animation",
      "Captation drone",
    ],
  },
  {
    icon: Calendar,
    eyebrow: "03 — Événementiel",
    title: "Vos moments clés, capturés avec exigence.",
    img: event,
    pitch:
      "Couverture professionnelle de vos événements — du briefing au livrable final, en photo et en vidéo, avec un rendu prêt à diffuser.",
    items: [
      "Conférences & séminaires",
      "Lancements produits",
      "Événements d'entreprise",
      "Mariages & cérémonies",
      "Live streaming",
      "Reportage photo professionnel",
    ],
  },
] as const;

export const SERVICE_FORM_OPTIONS = [
  "Stratégie marketing",
  "Production vidéo",
  "Branding",
  "Community management",
  "Couverture événement",
  "Autre",
] as const;
