import { site } from "@/data/site";
import { whatsappLink } from "@/lib/whatsapp";

export type Action = {
  label: string;
  href: string;
  external: boolean;
  primary?: boolean;
};

export type Channel = {
  id: string;
  label: string;
  detail: string;
  display: string;
  actions: Action[];
};

const c: Record<keyof typeof site.contact, string> = site.contact;

function socialActions(direct: string, profile: string): Action[] {
  const actions: Action[] = [];
  if (direct) {
    actions.push({ label: "Message direct", href: direct, external: true, primary: true });
  }
  actions.push({ label: "Voir le profil", href: profile, external: true });
  return actions;
}

const all: (Channel & { enabled: boolean })[] = [
  {
    id: "whatsapp",
    label: "WhatsApp",
    detail: "Message ou appel WhatsApp.",
    display: c.phone || `+${c.whatsapp}`,
    actions: [
      {
        label: "Écrire sur WhatsApp",
        href: whatsappLink("Bonjour FomaDev-Part, je voudrais discuter de mon projet."),
        external: true,
        primary: true,
      },
    ],
    enabled: Boolean(c.whatsapp),
  },
  {
    id: "phone",
    label: "Appel téléphonique",
    detail: "Appelez-nous directement.",
    display: c.phone,
    actions: [{ label: "Appeler", href: `tel:${c.phone}`, external: false }],
    enabled: Boolean(c.phone),
  },
  {
    id: "email",
    label: "E-mail",
    detail: "Pour un message détaillé ou des documents.",
    display: c.email,
    actions: [
      {
        label: "Envoyer un e-mail",
        href: `mailto:${c.email}?subject=${encodeURIComponent("Projet FomaDev-Part")}`,
        external: false,
      },
    ],
    enabled: Boolean(c.email),
  },
  {
    id: "messenger",
    label: "Facebook Messenger",
    detail: c.messengerDirect ? "Écrivez-nous ou découvrez notre page." : "Retrouvez-nous sur Facebook.",
    display: `facebook.com/${c.messenger}`,
    actions: socialActions(c.messengerDirect, `https://facebook.com/${c.messenger}`),
    enabled: Boolean(c.messenger),
  },
  {
    id: "instagram",
    label: "Instagram",
    detail: c.instagramDirect ? "Écrivez-nous ou découvrez notre profil." : "Retrouvez-nous sur Instagram.",
    display: `@${c.instagram}`,
    actions: socialActions(c.instagramDirect, `https://instagram.com/${c.instagram}`),
    enabled: Boolean(c.instagram),
  },
  {
    id: "x",
    label: "X",
    detail: c.xDirect ? "Écrivez-nous ou découvrez notre profil." : "Retrouvez-nous sur X.",
    display: `@${c.x}`,
    actions: socialActions(c.xDirect, `https://x.com/${c.x}`),
    enabled: Boolean(c.x),
  },
  {
    id: "threads",
    label: "Threads",
    detail: c.threadsDirect ? "Écrivez-nous ou découvrez notre profil." : "Retrouvez-nous sur Threads.",
    display: `@${c.threads}`,
    actions: socialActions(c.threadsDirect, `https://www.threads.com/@${c.threads}`),
    enabled: Boolean(c.threads),
  },
];

export const channels: Channel[] = all.filter((ch) => ch.enabled);

export const messageTemplate = `Bonjour FomaDev-Part,

Je souhaite : créer une application / maintenir une application
Type : web / mobile / desktop
Mon idée en 2 ou 3 phrases : …
Délai souhaité : …
Mon nom : …`;