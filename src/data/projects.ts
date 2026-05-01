import spotTv from "@/assets/project-spot-tv.jpg";
import btp from "@/assets/project-corporate-btp.jpg";
import conference from "@/assets/project-conference.jpg";
import ecom from "@/assets/project-ecommerce.jpg";
import event from "@/assets/event-coverage.jpg";
import editing from "@/assets/video-editing.jpg";

export interface ProjectEntry {
  img: string;
  tag: string;
  client: string;
  title: string;
  res: string;
}

export const PROJECTS: readonly ProjectEntry[] = [
  { img: spotTv, tag: "Spot publicitaire", client: "Marque cosmétique", title: "Campagne TV multicanale", res: "+2,3M de vues — 18 % de croissance des ventes." },
  { img: btp, tag: "Vidéo corporate", client: "Intelek BTP", title: "Film institutionnel & site web", res: "+45 % de leads qualifiés en 3 mois." },
  { img: conference, tag: "Couverture événement", client: "Yaoundé Business Summit", title: "Captation multi-cam 1 200 invités", res: "Diffusion live + 12 vidéos editorial." },
  { img: ecom, tag: "Campagne digitale", client: "Afrik Commerce", title: "Lancement e-commerce + ads Meta", res: "+312 % d'engagement — ROAS 4,1." },
  { img: event, tag: "Photo événementielle", client: "Cérémonie d'entreprise", title: "Reportage complet & livrables presse", res: "Couverture éditoriale 360°." },
  { img: editing, tag: "Post-production", client: "Studios partenaires", title: "Color grading & motion design", res: "Pipeline complet en interne." },
] as const;

// Sous-ensemble mis en avant sur la home
export interface HomeProject extends ProjectEntry {
  span: string;
}

export const HOME_PROJECTS: readonly HomeProject[] = [
  { ...PROJECTS[0], span: "md:col-span-7 md:row-span-2" },
  { ...PROJECTS[1], span: "md:col-span-5" },
  { ...PROJECTS[2], span: "md:col-span-5" },
  { ...PROJECTS[3], span: "md:col-span-6" },
  { ...PROJECTS[4], span: "md:col-span-6" },
] as const;
