import { site } from "@/data/site";
import { whatsappLink } from "@/lib/whatsapp";

export type Channel = {
  id: string;
  label: string;
  detail: string;
  display: string;
  href: string;
  cta: string;
  external: boolean;
};

const c = site.contact;

const all: (Channel & { enabled: boolean })[] = [
  {
    id: "whatsapp",
    label: "WhatsApp",
    detail: "Message ou appel WhatsApp.",
    display: c.phone || `+${c.whatsapp}`,
    href: whatsappLink("Bonjour FomaDev-Part, je voudrais discuter de mon projet."),
    cta: "Ouvrir WhatsApp",
    external: true,
    enabled: Boolean(c.whatsapp),
  },
  {
    id: "phone",
    label: "Appel téléphonique",
    detail: "Appelez-nous directement.",
    display: c.phone,
    href: `tel:${c.phone}`,
    cta: "Appeler",
    external: false,
    enabled: Boolean(c.phone),
  },
  {
    id: "email",
    label: "E-mail",
    detail: "Pour un message détaillé ou des documents.",
    display: c.email,
    href: `mailto:${c.email}?subject=${encodeURIComponent("Projet FomaDev-Part")}`,
    cta: "Envoyer un e-mail",
    external: false,
    enabled: Boolean(c.email),
  },
  {
    id: "messenger",
    label: "Facebook Messenger",
    detail: "Écrivez-nous sur Messenger.",
    display: `facebook.com/${c.messenger}`,
    href: `https://www.messenger.com/${c.messenger}`,
    cta: "Ouvrir Messenger",
    external: true,
    enabled: Boolean(c.messenger),
  },
  {
    id: "instagram",
    label: "Instagram",
    detail: "Envoyez-nous un message privé.",
    display: `@${c.instagram}`,
    href: `https://instagram.com/${c.instagram}`,
    cta: "Voir le profil",
    external: true,
    enabled: Boolean(c.instagram),
  },
  {
    id: "threads",
    label: "Threads",
    detail: "Retrouvez-nous sur Threads.",
    display: `@${c.threads}`,
    href: `https://www.threads.com/@${c.threads}`,
    cta: "Voir le profil",
    external: true,
    enabled: Boolean(c.threads),
  },
  {
    id: "x",
    label: "X",
    detail: "Écrivez-nous sur X.",
    display: `@${c.x}`,
    href: `https://x.com/${c.x}`,
    cta: "Voir le profil",
    external: true,
    enabled: Boolean(c.x),
  },
];

export const channels: Channel[] = all.filter((ch) => ch.enabled);

export const messageTemplate = `Bonjour FomaDev-Part,

Je souhaite : créer une application / maintenir une application
Type : web / mobile / desktop
Mon idée en 2 ou 3 phrases : …
Délai souhaité : …
Mon nom : …`;