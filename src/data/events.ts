// Données d'exemple : sera remplacé par la table `events` (Supabase).
// Les textes (descriptions, accroches, survol) sont dans messages/{fr,en}.json sous Events.items.<slug>.

export type EventStatus = "bientot" | "en-vente" | "complet" | "termine";

/** Portrait détouré du line-up, posé sur un fond de la charte (cartes dates au survol, page de l'événement) ;
 *  `from` : ville du DJ, affichée sous son nom quand le line-up réunit Lomé et Cotonou */
export type LineupEntry = {
  name: string;
  photo: string;
  tint: "copper-pale" | "violet-pale" | "solar-copper" | "warm-ivory";
  from?: "lome" | "cotonou";
};

export type TeufEvent = {
  slug: string;
  name: string;
  /** Lieu affiché ; null tant qu'il n'est pas annoncé */
  venue: string | null;
  city: string;
  country: string;
  /** Code ISO du pays (paiement SasPay : présélection du pays sur la page de paiement) */
  countryCode: "TG" | "BJ";
  /** Fuseau du lieu, pour afficher la date et l'heure locales */
  timeZone: string;
  startsAt: string;
  endsAt?: string;
  /** Début des DJ sets, quand la soirée commence par des activités */
  setsAt?: string;
  status: EventStatus;
  /** Fin de la vente en ligne (copie de `ticket_types.sales_end` du billet en ligne, qui fait foi) : le pop-up d'alerte
   *  `ClosingAlert` s'affiche sur l'accueil dans les 5 jours qui précèdent */
  onlineSalesEnd?: string;
  /** Capacité en base ; ignorée à l'affichage quand `unlimited` */
  capacity: number;
  /** Pas de limite de places (en ligne comme à la porte) : capacité et places restantes ne sont pas affichées */
  unlimited?: boolean;
  /** Tables (salons) vendues en plus de la capacité */
  tables?: number;
  /** Prix du billet le moins cher (FCFA), null si les tarifs ne sont pas annoncés */
  priceFrom: number | null;
  /** Visuel de la carte date : bannière de la soirée (1872 × 876), affichée entière sur mobile */
  image: string;
  /** Visuel du bloc « La soirée » de la page de l'événement (affiché au format bannière 1872 × 876) */
  aboutImage: string;
  /** Logo du lieu dans le hero de l'accueil */
  logo?: string;
  /** Sticker de la carte date (DESIGN.md §6.1) */
  sticker: { src: string; rotate: number };
  /** Fond du bloc infos de la carte date (duo Ivoire ou Pêche) */
  tint: "ivoire" | "peche";
  /** Styles joués, affichés avec le line-up */
  genres?: string;
  lineup: LineupEntry[];
};

export const events: TeufEvent[] = [
  {
    slug: "la-teuf-karma",
    name: "THE CROSSOVER au KARMA",
    venue: "KARMA",
    city: "Lomé",
    country: "Togo",
    countryCode: "TG",
    timeZone: "Africa/Lome",
    // 21 h - 3 h à Lomé (UTC+0)
    startsAt: "2026-11-27T21:00:00Z",
    endsAt: "2026-11-28T03:00:00Z",
    // Soirée passée : archives de la page Événements (migration 0022 : `ended` en base)
    status: "termine",
    capacity: 100,
    tables: 4,
    priceFrom: 5000,
    image: "/images/events/the-crossover.jpg",
    aboutImage: "/images/events/the-crossover.jpg",
    logo: "/images/events/karma-logo.png",
    sticker: { src: "/stickers/dj-karma.png", rotate: 6 },
    tint: "ivoire",
    genres: "House, Afro House, Afro Tech, SA Tech",
    lineup: [
      { name: "Shayn", photo: "/images/lineup/dj-shayn.png", tint: "copper-pale" },
      { name: "AK2M", photo: "/images/lineup/dj-ak2m.png", tint: "violet-pale" },
      { name: "Jaguar", photo: "/images/lineup/dj-jaguar.png", tint: "solar-copper" },
    ],
  },
  {
    slug: "la-teuf-cotonou",
    name: "BEYOND THE HORIZON à Zone 5 Playa",
    venue: "Zone 5 Playa",
    city: "Cotonou",
    country: "Bénin",
    countryCode: "BJ",
    timeZone: "Africa/Porto-Novo",
    // 14 h - 3 h à Cotonou (UTC+1), DJ sets dès 17 h ; surf et moto avec RIDERS & SEA dès 14 h
    startsAt: "2026-12-12T13:00:00Z",
    endsAt: "2026-12-13T02:00:00Z",
    setsAt: "2026-12-12T16:00:00Z",
    status: "en-vente",
    // Vente en ligne jusqu'au jour de la soirée à midi (migration 0022)
    onlineSalesEnd: "2026-12-12T11:00:00Z",
    capacity: 100000,
    unlimited: true,
    priceFrom: 5000,
    image: "/images/events/beyond-the-horizon-flyer.jpg",
    aboutImage: "/images/events/beyond-the-horizon-flyer.jpg",
    sticker: { src: "/stickers/palmiers.png", rotate: -8 },
    tint: "peche",
    genres: "Afro House, House, Techno",
    lineup: [
      { name: "Shayn", photo: "/images/lineup/dj-shayn.png", tint: "copper-pale", from: "lome" },
      { name: "AK2M", photo: "/images/lineup/dj-ak2m.png", tint: "violet-pale", from: "lome" },
      { name: "The Mask", photo: "/images/djs/cutouts/mask.png", tint: "solar-copper", from: "lome" },
      { name: "Jaguar", photo: "/images/lineup/dj-jaguar.png", tint: "solar-copper", from: "cotonou" },
      { name: "Eiya", photo: "/images/djs/cutouts/eiya.png", tint: "copper-pale", from: "cotonou" },
      { name: "Gogosky", photo: "/images/djs/cutouts/gogosky.png", tint: "violet-pale", from: "cotonou" },
    ],
  },
];

const byDate = (a: TeufEvent, b: TeufEvent) => a.startsAt.localeCompare(b.startsAt);

export const upcomingEvents = events.filter((e) => e.status !== "termine").sort(byDate);
export const pastEvents = events.filter((e) => e.status === "termine").sort((a, b) => byDate(b, a));

export const nextEvent = upcomingEvents[0];
