/**
 * Calculator Registry — Single Source of Truth for all calculators.
 *
 * This module defines the canonical metadata for every calculator, category and
 * cross-cutting concern (search, recommendations, navigation, SEO, schema, sources).
 *
 * Rules of the registry:
 * - One entry per calculator.
 * - Categories are defined here; `category-icons.ts` only provides the SVG icons.
 * - All consumer code (search, categories, recommendations, hub, homepage) reads from this file.
 * - Adding a new calculator in the future means adding one record here.
 */

import { icons } from "../category-icons";
import type { Recommendation } from "../recommendations/types";

export type CalculatorCountry = "NL";
export type CalculatorLanguage = "nl";
export type CalculatorStatus = "active" | "draft" | "deprecated";
export type CalculatorDifficulty = "beginner" | "intermediate" | "advanced";

export interface SearchItem {
  title: string;
  url: string;
  keywords: string[];
  category: string;
  description: string;
  intents: string[];
  icon: string;
}

export interface CalculatorSeo {
  title: string;
  description: string;
}

export interface CalculatorHowToStep {
  name: string;
  text: string;
}

export interface CalculatorSchema {
  howTo?: {
    name: string;
    description: string;
    totalTime: string;
    steps: CalculatorHowToStep[];
  };
}

export interface CalculatorOfficialSource {
  label: string;
  title: string;
  description: string;
  href: string;
}

export interface CalculatorCategory {
  id: string;
  label: string;
  href: string;
  iconKey: string;
  accent: string;
  description: string;
  /** Whether the category has a dedicated `/categorie/{slug}/` page. */
  hasPage: boolean;
  /** Whether the category appears on the homepage category grid. */
  showOnHome: boolean;
}

export interface CalculatorDefinition {
  id: string;
  slug: string;
  url: string;
  title: string;
  shortTitle: string;
  /** Optional title used by the recommendation engine when it references this calculator. */
  recommendationTitle?: string;
  description: string;
  /** Concise description used for search results and category/hub cards. */
  shortDescription: string;
  /** Primary category. */
  category: string;
  /** Additional categories where the calculator should also appear (e.g. hub / category pages). */
  secondaryCategories?: string[];
  iconKey: string;
  keywords: string[];
  intents: string[];
  related: string[];
  difficulty: CalculatorDifficulty;
  country: CalculatorCountry;
  language: CalculatorLanguage;
  status: CalculatorStatus;
  year: number;
  featured: boolean;
  popular: boolean;
  isNew: boolean;
  badge?: string;
  lastUpdated: string;
  seo: CalculatorSeo;
  schema: CalculatorSchema;
  officialSources: CalculatorOfficialSource[];
  /** Optional tagline shown on the homepage featured card. */
  question?: string;
  /** Optional label used by the homepage quick-link chips. */
  quickLinkLabel?: string;
}

export interface CategoryListItem {
  id: string;
  label: string;
  href: string;
}

export interface HomeCategoryItem extends CategoryListItem {
  icon: string;
}

export interface CalculatorGridItem {
  title: string;
  href: string;
  description: string;
  badge?: string;
  icon: string;
  accent: string;
}

export interface CalculatorHubGroup {
  category: string;
  accent: string;
  items: CalculatorGridItem[];
}

export interface FeaturedCardItem {
  id: string;
  title: string;
  href: string;
  keywords: string;
  icon: string;
  accent: string;
  question: string;
}

export interface QuickLinkItem {
  label: string;
  href: string;
}

// ============================================================================
// Categories
// ============================================================================

export const calculatorCategories: CalculatorCategory[] = [
  {
    id: "Inkomen",
    label: "Inkomen",
    href: "/categorie/inkomen/",
    iconKey: "euro",
    accent: "#2563eb",
    description: "Berekeningen voor loon, salaris, vakantiegeld en toeslagen.",
    hasPage: true,
    showOnHome: true,
  },
  {
    id: "Wonen",
    label: "Wonen",
    href: "/categorie/wonen/",
    iconKey: "house",
    accent: "#d97706",
    description: "Berekeningen voor hypotheek, wonen en maandlasten.",
    hasPage: true,
    showOnHome: true,
  },
  {
    id: "Belasting",
    label: "Belasting",
    href: "/categorie/belasting/",
    iconKey: "calc",
    accent: "#2563eb",
    description: "Berekeningen voor btw, tarieven en omrekenen.",
    hasPage: true,
    showOnHome: true,
  },
  {
    id: "Ondernemen",
    label: "Ondernemen",
    href: "/categorie/ondernemen/",
    iconKey: "person",
    accent: "#7c3aed",
    description: "Berekeningen voor zzp'ers, ondernemers en importkosten.",
    hasPage: true,
    showOnHome: true,
  },
  {
    id: "Auto",
    label: "Auto",
    href: "/categorie/auto/",
    iconKey: "car",
    accent: "#0891b2",
    description: "Berekeningen voor auto importkosten, bpm en RDW.",
    hasPage: true,
    showOnHome: true,
  },
  {
    id: "Toeslagen",
    label: "Toeslagen",
    href: "/toeslagen-calculator/",
    iconKey: "money",
    accent: "#059669",
    description: "Bereken huur- en zorgtoeslag op basis van je situatie.",
    hasPage: false,
    showOnHome: true,
  },
];

// ============================================================================
// Calculators
// ============================================================================

export const calculators: CalculatorDefinition[] = [
  {
    id: "bruto-netto",
    slug: "bruto-netto-2026",
    url: "/bruto-netto-2026/",
    title: "Bruto netto 2026",
    shortTitle: "Bruto netto 2026",
    description:
      "Bereken je bruto-netto salaris in 2026. Zie direct je nettoloon, loonheffing, vakantiegeld, pensioen en loonheffingskorting. Gebaseerd op officiële Belastingdienst tarieven.",
    shortDescription: "Wat houd je netto over van je bruto salaris in 2026?",
    category: "Inkomen",
    iconKey: "euro",
    keywords: ["bruto netto", "netto", "bruto", "salaris", "loon", "inkomen", "werknemer"],
    intents: ["meer salaris", "loon", "netto loon", "bruto loon", "salaris berekenen", "inkomen"],
    related: ["salaris", "vakantiegeld", "toeslagen", "hypotheek", "zzp"],
    difficulty: "beginner",
    country: "NL",
    language: "nl",
    status: "active",
    year: 2026,
    featured: true,
    popular: true,
    isNew: false,
    lastUpdated: "2026-06-30",
    question: "Wat houd ik netto over?",
    quickLinkLabel: "Netto salaris",
    seo: {
      title: "Bruto netto 2026 | Nettoloon berekenen | Calculatieloket.nl",
      description:
        "Bereken je bruto-netto salaris in 2026. Zie direct je nettoloon, loonheffing, vakantiegeld, pensioen en loonheffingskorting. Gebaseerd op officiële Belastingdienst tarieven.",
    },
    schema: {
      howTo: {
        name: "Bruto netto salaris berekenen in 2026",
        description: "Stappen om je netto salaris in 2026 te berekenen.",
        totalTime: "PT1M",
        steps: [
          { name: "Vul je bruto maandsalaris in", text: "Voer je bruto maandsalaris in, inclusief vakantiegeld." },
          { name: "Vul je pensioenpremie in", text: "Voer het werknemersdeel van je pensioenpremie per maand in." },
          { name: "Pas loonheffingskorting toe", text: "Zet de loonheffingskorting aan als je deze bij je werkgever hebt." },
          { name: "Bekijk je netto salaris", text: "De calculator toont je netto salaris per maand en per jaar." },
          { name: "Vergelijk met en zonder korting", text: "Zie direct het verschil als je de loonheffingskorting niet zou toepassen." },
        ],
      },
    },
    officialSources: [
      {
        label: "Officiële bron",
        title: "Belastingdienst — Box 1 tarieven 2026",
        description: "Actuele tarieven en schijven voor de inkomstenbelasting.",
        href: "https://www.belastingdienst.nl/wps/wcm/connect/bldcontentnl/belastingdienst/prive/inkomstenbelasting/heffingskortingen_boxen_tarieven/boxen_en_tarieven/box_1/box_1",
      },
      {
        label: "Officiële bron",
        title: "Belastingdienst — Algemene heffingskorting 2026",
        description: "Tabel en maximale bedragen voor de algemene heffingskorting.",
        href: "https://www.belastingdienst.nl/wps/wcm/connect/bldcontentnl/belastingdienst/prive/inkomstenbelasting/heffingskortingen_boxen_tarieven/heffingskortingen/algemene_heffingskorting/tabel-algemene-heffingskorting-2026",
      },
      {
        label: "Officiële bron",
        title: "Belastingdienst — Arbeidskorting 2026",
        description: "Tabel en maximale bedragen voor de arbeidskorting.",
        href: "https://www.belastingdienst.nl/wps/wcm/connect/bldcontentnl/belastingdienst/prive/inkomstenbelasting/heffingskortingen_boxen_tarieven/heffingskortingen/arbeidskorting/tabel-arbeidskorting-2026",
      },
    ],
  },
  {
    id: "bruto-netto-2027",
    slug: "bruto-netto-2027",
    url: "/bruto-netto-2027/",
    title: "Bruto netto 2027",
    shortTitle: "Bruto netto 2027",
    description: "Bereken je gemiddelde nettoloon in 2027 met vakantiegeld, pensioen en heffingskortingen.",
    shortDescription: "Wat houd je netto over in 2027?",
    category: "Inkomen",
    iconKey: "euro",
    keywords: ["bruto netto 2027", "salaris 2027", "nettoloon 2027"],
    intents: ["salaris berekenen 2027", "netto loon 2027"],
    related: ["bruto-netto", "salaris"],
    difficulty: "beginner",
    country: "NL",
    language: "nl",
    status: "active",
    year: 2027,
    featured: false,
    popular: false,
    isNew: true,
    lastUpdated: "2026-12-28",
    officialSources: [
      {
        label: "Officiële bron",
        title: "Belastingdienst — Box 1 tarieven 2027",
        description: "Tarieven voor inkomen uit werk en woning.",
        href: "https://www.belastingdienst.nl/wps/wcm/connect/bldcontentnl/belastingdienst/prive/inkomstenbelasting/heffingskortingen_boxen_tarieven/boxen_en_tarieven/box_1/box_1",
      },
      {
        label: "Officiële bron",
        title: "Belastingdienst — Algemene heffingskorting 2027",
        description: "De officiële bedragen en afbouw.",
        href: "https://www.belastingdienst.nl/wps/wcm/connect/bldcontentnl/belastingdienst/prive/inkomstenbelasting/heffingskortingen_boxen_tarieven/heffingskortingen/algemene_heffingskorting/tabel-algemene-heffingskorting-2027",
      },
      {
        label: "Officiële bron",
        title: "Belastingdienst — Arbeidskorting 2027",
        description: "De officiële opbouw en afbouw.",
        href: "https://www.belastingdienst.nl/wps/wcm/connect/bldcontentnl/belastingdienst/prive/inkomstenbelasting/heffingskortingen_boxen_tarieven/heffingskortingen/arbeidskorting/tabel-arbeidskorting-2027",
      },
    ],
    seo: { title: "Bruto netto salaris 2027 berekenen | Calculatieloket.nl", description: "Bereken een indicatie van je nettoloon in 2027 inclusief vakantiegeld, pensioen en heffingskortingen." },
  },
  {
    id: "salaris",
    slug: "salaris-calculator",
    url: "/salaris-calculator/",
    title: "Salaris calculator",
    shortTitle: "Salaris calculator",
    recommendationTitle: "Salaris vergelijken",
    description: "Vergelijk bruto bedragen en zie direct het netto effect. Gebaseerd op Belastingdienst tarieven.",
    shortDescription: "Vergelijk bruto bedragen en zie direct het netto effect.",
    category: "Inkomen",
    iconKey: "money",
    keywords: ["salaris", "loon", "bruto netto", "inkomen", "werknemer"],
    intents: ["meer salaris", "salaris", "salaris vergelijken"],
    related: ["bruto-netto", "toeslagen", "hypotheek", "zzp"],
    difficulty: "beginner",
    country: "NL",
    language: "nl",
    status: "active",
    year: 2026,
    featured: false,
    popular: false,
    isNew: false,
    lastUpdated: "2026-06-30",
    quickLinkLabel: "Salaris",
    seo: {
      title: "Salaris Calculator 2026 — Bruto naar netto | Calculatieloket.nl",
      description:
        "Bereken je nettosalaris in 2026. Vul bruto loon, pensioenpercentage en loonheffingskorting in voor een directe netto-indicatie per maand. Gebaseerd op Belastingdienst tarieven.",
    },
    schema: {
      howTo: {
        name: "Salaris berekenen in 2026",
        description: "Stappen om je bruto salaris om te rekenen naar netto in 2026.",
        totalTime: "PT1M",
        steps: [
          { name: "Vul je bruto maandsalaris in", text: "Voer je bruto maandsalaris in." },
          { name: "Vul je pensioenpercentage in", text: "Voer het percentage in dat je zelf aan pensioenpremie betaalt." },
          { name: "Pas loonheffingskorting toe", text: "Zet de loonheffingskorting aan als je deze bij je werkgever hebt." },
          { name: "Bekijk je netto salaris", text: "De calculator toont je netto salaris per maand en per jaar." },
          { name: "Vergelijk met en zonder korting", text: "Zie direct het verschil als je de loonheffingskorting niet zou toepassen." },
        ],
      },
    },
    officialSources: [
      {
        label: "Officiële bron",
        title: "Belastingdienst — Box 1 tarieven 2026",
        description: "Actuele tarieven en schijven voor de inkomstenbelasting.",
        href: "https://www.belastingdienst.nl/wps/wcm/connect/bldcontentnl/belastingdienst/prive/inkomstenbelasting/heffingskortingen_boxen_tarieven/boxen_en_tarieven/box_1/box_1",
      },
      {
        label: "Officiële bron",
        title: "Belastingdienst — Algemene heffingskorting 2026",
        description: "Tabel en maximale bedragen voor de algemene heffingskorting.",
        href: "https://www.belastingdienst.nl/wps/wcm/connect/bldcontentnl/belastingdienst/prive/inkomstenbelasting/heffingskortingen_boxen_tarieven/heffingskortingen/algemene_heffingskorting/tabel-algemene-heffingskorting-2026",
      },
      {
        label: "Officiële bron",
        title: "Belastingdienst — Arbeidskorting 2026",
        description: "Tabel en maximale bedragen voor de arbeidskorting.",
        href: "https://www.belastingdienst.nl/wps/wcm/connect/bldcontentnl/belastingdienst/prive/inkomstenbelasting/heffingskortingen_boxen_tarieven/heffingskortingen/arbeidskorting/tabel-arbeidskorting-2026",
      },
    ],
  },
  {
    id: "vakantiegeld",
    slug: "vakantiegeld-calculator",
    url: "/vakantiegeld-calculator/",
    title: "Vakantiegeld calculator",
    shortTitle: "Vakantiegeld calculator",
    recommendationTitle: "Vakantiegeld berekenen",
    description: "Bereken hoeveel vakantiegeld je netto krijgt in 2026. Gebaseerd op bruto maandsalaris, pensioen en loonheffingskorting.",
    shortDescription: "Hoeveel vakantiegeld houd je netto over na inhoudingen?",
    category: "Inkomen",
    iconKey: "sun",
    keywords: ["vakantiegeld", "vakantie", "geld", "netto", "bruto", "salaris"],
    intents: ["vakantie", "vakantiegeld", "vakantie geld"],
    related: ["bruto-netto", "salaris", "toeslagen", "hypotheek", "zzp"],
    difficulty: "beginner",
    country: "NL",
    language: "nl",
    status: "active",
    year: 2026,
    featured: false,
    popular: false,
    isNew: true,
    badge: "Nieuw",
    lastUpdated: "2026-07-02",
    seo: {
      title: "Vakantiegeld berekenen 2026 | Netto vakantiegeld | Calculatieloket.nl",
      description: "Bereken hoeveel vakantiegeld je netto krijgt in 2026. Gebaseerd op bruto maandsalaris, pensioen en loonheffingskorting.",
    },
    schema: {
      howTo: {
        name: "Vakantiegeld berekenen",
        description: "Stappen om een indicatie te krijgen van je netto vakantiegeld in 2026.",
        totalTime: "PT1M",
        steps: [
          { name: "Vul je bruto maandsalaris in", text: "Voer het bruto maandsalaris in waarover je vakantiegeld wilt berekenen." },
          { name: "Kies het vakantiegeldpercentage", text: "De standaard is 8%, maar je kunt een afwijkend percentage invullen." },
          { name: "Vul je pensioenpremie in", text: "Voer het werknemersdeel van je pensioenpremie per maand in." },
          { name: "Pas loonheffingskorting toe", text: "Zet de loonheffingskorting aan als je deze bij je werkgever hebt." },
          { name: "Bekijk je netto vakantiegeld", text: "De calculator toont je bruto vakantiegeld, de geschatte inhouding en het netto bedrag." },
        ],
      },
    },
    officialSources: [
      {
        label: "Officiële bron",
        title: "Belastingdienst — Box 1 tarieven 2026",
        description: "Actuele tarieven en schijven voor de inkomstenbelasting.",
        href: "https://www.belastingdienst.nl/wps/wcm/connect/bldcontentnl/belastingdienst/prive/inkomstenbelasting/heffingskortingen_boxen_tarieven/boxen_en_tarieven/box_1/box_1",
      },
      {
        label: "Officiële bron",
        title: "Belastingdienst — Algemene heffingskorting 2026",
        description: "Tabel en maximale bedragen voor de algemene heffingskorting.",
        href: "https://www.belastingdienst.nl/wps/wcm/connect/bldcontentnl/belastingdienst/prive/inkomstenbelasting/heffingskortingen_boxen_tarieven/heffingskortingen/algemene_heffingskorting/tabel-algemene-heffingskorting-2026",
      },
      {
        label: "Officiële bron",
        title: "Belastingdienst — Arbeidskorting 2026",
        description: "Tabel en maximale bedragen voor de arbeidskorting.",
        href: "https://www.belastingdienst.nl/wps/wcm/connect/bldcontentnl/belastingdienst/prive/inkomstenbelasting/heffingskortingen_boxen_tarieven/heffingskortingen/arbeidskorting/tabel-arbeidskorting-2026",
      },
      {
        label: "Officiële bron",
        title: "Rijksoverheid — Vakantiegeld",
        description: "Algemene informatie over vakantiegeld en wanneer je het krijgt.",
        href: "https://www.rijksoverheid.nl/vraag-en-antwoord/vakantiedagen-en-vakantiegeld/hoe-hoog-is-mijn-vakantiegeld",
      },
    ],
  },
  {
    id: "toeslagen",
    slug: "toeslagen-calculator",
    url: "/toeslagen-calculator/",
    title: "Toeslagen calculator",
    shortTitle: "Toeslagen berekenen",
    recommendationTitle: "Toeslagen berekenen",
    description:
      "Bereken een indicatie van zorgtoeslag en huurtoeslag voor 2026 op basis van inkomen, huur en huishouden. Gebaseerd op regels van Dienst Toeslagen.",
    shortDescription: "Bereken snel je huur- en zorgtoeslag op basis van inkomen.",
    category: "Inkomen",
    iconKey: "money",
    keywords: ["toeslagen", "zorgtoeslag", "zorgtoeslagen", "huurtoeslag", "huurtoeslagen", "zorg", "huur", "wonen", "inkomen"],
    intents: ["zorgverzekering", "zorgtoeslag", "huurtoeslag", "zorg toeslag", "huur toeslag", "toeslag"],
    related: ["bruto-netto", "salaris", "hypotheek", "zzp"],
    difficulty: "beginner",
    country: "NL",
    language: "nl",
    status: "active",
    year: 2026,
    featured: true,
    popular: true,
    isNew: false,
    badge: "Populair",
    lastUpdated: "2026-11-20",
    question: "Krijg een indicatie van huur- of zorgtoeslag.",
    quickLinkLabel: "Toeslagen",
    seo: {
      title: "Toeslagen Calculator 2026 — Zorgtoeslag en huurtoeslag indicatie | Calculatieloket.nl",
      description:
        "Bereken een indicatie van zorgtoeslag en huurtoeslag voor 2026 op basis van inkomen, huur en huishouden. Gebaseerd op regels van Dienst Toeslagen.",
    },
    schema: {
      howTo: {
        name: "Huurtoeslag en zorgtoeslag berekenen",
        description: "Stappen om een indicatie van je huur- en zorgtoeslag in 2026 te krijgen.",
        totalTime: "PT1M",
        steps: [
          { name: "Vul je bruto jaarinkomen in", text: "Voer je bruto jaarinkomen in." },
          { name: "Kies je huishouden", text: "Geef aan of je alleenstaand bent of met een partner woont." },
          { name: "Vul eventueel partner inkomen in", text: "Als je een partner hebt, voer dan ook het bruto jaarinkomen in." },
          { name: "Vul je maandelijkse huur in", text: "Voer de kale huur in, exclusief servicekosten." },
          { name: "Bekijk je toeslag", text: "De calculator toont een indicatie van huurtoeslag en zorgtoeslag per maand." },
        ],
      },
    },
    officialSources: [
      {
        label: "Officiële bron",
        title: "Dienst Toeslagen — Huurtoeslag",
        description: "Informatie en voorwaarden voor huurtoeslag.",
        href: "https://www.toeslagen.nl/huurtoeslag",
      },
      {
        label: "Officiële bron",
        title: "Dienst Toeslagen — Zorgtoeslag",
        description: "Informatie en inkomensgrenzen voor zorgtoeslag.",
        href: "https://www.belastingdienst.nl/wps/wcm/connect/nl/zorgtoeslag/content/maximaal-inkomen-voor-zorgtoeslag",
      },
      {
        label: "Officiële bron",
        title: "Toeslagenkaart 2026",
        description: "Overzicht van alle toeslagen en bedragen voor 2026.",
        href: "https://www.belastingdienst.nl/wps/wcm/connect/bldcontentnl/themaoverstijgend/brochures_en_publicaties/toeslagenkaart",
      },
    ],
  },
  {
    id: "zorgtoeslag-2027",
    slug: "zorgtoeslag-berekenen-2027",
    url: "/zorgtoeslag-berekenen-2027/",
    title: "Zorgtoeslag 2027 berekenen",
    shortTitle: "Zorgtoeslag 2027",
    recommendationTitle: "Zorgtoeslag 2027 berekenen",
    description:
      "Bereken een indicatie van je zorgtoeslag in 2027 op basis van toetsingsinkomen, toeslagpartner, vermogen en leeftijd. Gebaseerd op de officiële formule van Dienst Toeslagen.",
    shortDescription: "Bereken een indicatie van je zorgtoeslag in 2027.",
    category: "Inkomen",
    secondaryCategories: ["Toeslagen"],
    iconKey: "heart",
    keywords: ["zorgtoeslag 2027", "zorgtoeslag berekenen 2027", "zorg toeslag 2027", "zorgtoeslag", "toeslag zorg", "zorgverzekering"],
    intents: ["zorgtoeslag berekenen 2027", "zorgtoeslag 2027", "hoeveel zorgtoeslag 2027", "mogelijk in aanmerking voor zorgtoeslag 2027"],
    related: ["toeslagen", "bruto-netto-2027", "kindgebonden-budget"],
    difficulty: "beginner",
    country: "NL",
    language: "nl",
    status: "active",
    year: 2027,
    featured: false,
    popular: false,
    isNew: true,
    badge: "Nieuw",
    lastUpdated: "2026-12-31",
    question: "Hoeveel zorgtoeslag krijg ik in 2027?",
    quickLinkLabel: "Zorgtoeslag 2027",
    seo: {
      title: "Zorgtoeslag 2027 berekenen – gratis indicatie | Calculatieloket.nl",
      description:
        "Bereken een indicatie van je zorgtoeslag in 2027 op basis van toetsingsinkomen, toeslagpartner, vermogen en leeftijd. Gebaseerd op de officiële formule van Dienst Toeslagen.",
    },
    schema: {
      howTo: {
        name: "Zorgtoeslag 2027 berekenen",
        description: "Stappen om een indicatie van je zorgtoeslag in 2027 te berekenen.",
        totalTime: "PT1M",
        steps: [
          { name: "Vul je toetsingsinkomen in", text: "Voer je geschatte toetsingsinkomen over 2027 in." },
          { name: "Geef je leeftijd en huishouden aan", text: "Vul je leeftijd in en geef aan of je een toeslagpartner hebt." },
          { name: "Vul eventueel partner inkomen in", text: "Als je een toeslagpartner hebt, voer dan ook diens toetsingsinkomen in." },
          { name: "Vul je vermogen in", text: "Voer je relevante vermogen op 1 januari 2027 in." },
          { name: "Bekijk je indicatie", text: "De calculator toont een indicatie van je zorgtoeslag per maand en per jaar." },
        ],
      },
    },
    officialSources: [
      {
        label: "Officiële bron",
        title: "Dienst Toeslagen — Hoeveel zorgtoeslag krijg ik",
        description: "Officiële maandtabellen zorgtoeslag 2027.",
        href: "https://www.belastingdienst.nl/wps/wcm/connect/nl/zorgtoeslag/content/hoeveel-zorgtoeslag",
      },
      {
        label: "Officiële bron",
        title: "Dienst Toeslagen — Maximaal inkomen voor zorgtoeslag",
        description: "Inkomensgrenzen voor zorgtoeslag 2027.",
        href: "https://www.belastingdienst.nl/wps/wcm/connect/nl/zorgtoeslag/content/maximaal-inkomen-voor-zorgtoeslag",
      },
      {
        label: "Officiële bron",
        title: "Wet op de zorgtoeslag",
        description: "Wettelijke grondslag voor de zorgtoeslagberekening.",
        href: "https://wetten.overheid.nl/BWBR0018451/",
      },
      {
        label: "Officiële bron",
        title: "Staatsblad 2025, 412 — percentages drempel- en toetsingsinkomen",
        description: "Norm- en afbouwpercentages zorgtoeslag voor 2027.",
        href: "https://zoek.officielebekendmakingen.nl/stb-2025-412.html",
      },
    ],
  },
  {
    id: "huurtoeslag-2027",
    slug: "huurtoeslag-berekenen-2027",
    url: "/huurtoeslag-berekenen-2027/",
    title: "Huurtoeslag 2027 berekenen",
    shortTitle: "Huurtoeslag 2027",
    recommendationTitle: "Huurtoeslag 2027 berekenen",
    description:
      "Bereken een indicatie van je huurtoeslag in 2027 op basis van kale huur, huishouden, toetsingsinkomen en vermogen. Gebaseerd op de officiële formule van Dienst Toeslagen.",
    shortDescription: "Bereken een indicatie van je huurtoeslag in 2027.",
    category: "Inkomen",
    secondaryCategories: ["Toeslagen"],
    iconKey: "house",
    keywords: ["huurtoeslag 2027", "huurtoeslag berekenen 2027", "huur toeslag 2027", "huurtoeslag", "toeslag huur", "huur subsidie"],
    intents: ["huurtoeslag berekenen 2027", "huurtoeslag 2027", "hoeveel huurtoeslag 2027", "mogelijk in aanmerking voor huurtoeslag 2027"],
    related: ["toeslagen", "zorgtoeslag-2027", "bruto-netto-2027"],
    difficulty: "beginner",
    country: "NL",
    language: "nl",
    status: "active",
    year: 2027,
    featured: false,
    popular: false,
    isNew: true,
    badge: "Nieuw",
    lastUpdated: "2026-12-31",
    question: "Hoeveel huurtoeslag krijg ik in 2027?",
    quickLinkLabel: "Huurtoeslag 2027",
    seo: {
      title: "Huurtoeslag 2027 berekenen | Calculatieloket",
      description:
        "Bereken een indicatie van je huurtoeslag in 2027 op basis van kale huur, huishouden, toetsingsinkomen en vermogen. Gebaseerd op de officiële formule van Dienst Toeslagen.",
    },
    schema: {
      howTo: {
        name: "Huurtoeslag 2027 berekenen",
        description: "Stappen om een indicatie van je huurtoeslag in 2027 te berekenen.",
        totalTime: "PT1M",
        steps: [
          { name: "Vul je kale maandhuur in", text: "Voer de kale huur in, exclusief servicekosten." },
          { name: "Geef je leeftijd en huishouden aan", text: "Vul je leeftijd in en geef de grootte van je huishouden aan." },
          { name: "Vul je toetsingsinkomen in", text: "Voer je geschatte toetsingsinkomen over 2027 in." },
          { name: "Vul je vermogen in", text: "Voer je relevante vermogen op 1 januari 2027 in." },
          { name: "Bekijk je indicatie", text: "De calculator toont een indicatie van je huurtoeslag per maand en per jaar." },
        ],
      },
    },
    officialSources: [
      {
        label: "Officiële bron",
        title: "Dienst Toeslagen — Hoeveel huurtoeslag krijg ik",
        description: "Informatie en voorwaarden voor huurtoeslag.",
        href: "https://www.belastingdienst.nl/wps/wcm/connect/nl/huurtoeslag/content/hoeveel-huurtoeslag",
      },
      {
        label: "Officiële bron",
        title: "Dienst Toeslagen — Maximaal vermogen huurtoeslag",
        description: "Vermogensgrenzen voor huurtoeslag 2027.",
        href: "https://www.belastingdienst.nl/wps/wcm/connect/nl/huurtoeslag/content/maximaal-vermogen-huurtoeslag",
      },
      {
        label: "Officiële bron",
        title: "Regeling huurtoeslaggrenzen 2027",
        description: "Wettelijk vastgestelde grenzen en parameters voor 2027.",
        href: "https://zoek.officielebekendmakingen.nl/stcrt-2026-39507.html",
      },
      {
        label: "Officiële bron",
        title: "Volkshuisvesting Nederland — Huurtoeslagparameters",
        description: "Overzicht van de huurtoeslagparameters voor 2026 en 2027.",
        href: "https://www.volkshuisvestingnederland.nl/onderwerpen/huren-en-wonen/inkomensgrenzen-huurprijsgrenzen-en-huurtoeslagparameters/huurtoeslagparameters",
      },
    ],
  },
  {
    id: "kindgebonden-budget-2027",
    slug: "kindgebonden-budget-berekenen-2027",
    url: "/kindgebonden-budget-berekenen-2027/",
    title: "Kindgebonden budget 2027 berekenen",
    shortTitle: "Kindgebonden budget 2027",
    recommendationTitle: "Kindgebonden budget 2027 berekenen",
    description:
      "Bereken een indicatie van je kindgebonden budget in 2027 op basis van het aantal en de leeftijd van je kinderen, toeslagpartner, toetsingsinkomen en vermogen. Gebaseerd op de officiële formule van Dienst Toeslagen.",
    shortDescription: "Bereken een indicatie van je kindgebonden budget in 2027.",
    category: "Inkomen",
    secondaryCategories: ["Toeslagen"],
    iconKey: "users",
    keywords: ["kindgebonden budget 2027", "kindgebonden budget berekenen 2027", "kinderbudget 2027", "kindgebonden budget", "toeslag kinderen", "kgb 2027"],
    intents: ["kindgebonden budget berekenen 2027", "kindgebonden budget 2027", "hoeveel kindgebonden budget 2027", "kinderbudget 2027"],
    related: ["toeslagen", "zorgtoeslag-2027", "huurtoeslag-2027"],
    difficulty: "beginner",
    country: "NL",
    language: "nl",
    status: "active",
    year: 2027,
    featured: false,
    popular: false,
    isNew: true,
    badge: "Nieuw",
    lastUpdated: "2027-01-01",
    question: "Hoeveel kindgebonden budget krijg ik in 2027?",
    quickLinkLabel: "Kindgebonden budget 2027",
    seo: {
      title: "Kindgebonden budget 2027 berekenen | Calculatieloket",
      description:
        "Bereken een indicatie van je kindgebonden budget in 2027 op basis van het aantal en de leeftijd van je kinderen, toeslagpartner, toetsingsinkomen en vermogen.",
    },
    schema: {
      howTo: {
        name: "Kindgebonden budget 2027 berekenen",
        description: "Stappen om een indicatie van je kindgebonden budget in 2027 te berekenen.",
        totalTime: "PT1M",
        steps: [
          { name: "Geef je toeslagpartner aan", text: "Geef aan of je een toeslagpartner hebt." },
          { name: "Vul je toetsingsinkomen in", text: "Voer je geschatte toetsingsinkomen over 2027 in." },
          { name: "Voeg je kinderen toe", text: "Vul voor elk kind het geboortejaar en de geboortemaand in." },
          { name: "Vul je vermogen in", text: "Voer je relevante vermogen op 1 januari 2027 in." },
          { name: "Bekijk je indicatie", text: "De calculator toont een indicatie van je kindgebonden budget per maand en per jaar." },
        ],
      },
    },
    officialSources: [
      {
        label: "Officiële bron",
        title: "Dienst Toeslagen — Kindgebonden budget",
        description: "Voorwaarden en informatie over kindgebonden budget.",
        href: "https://www.belastingdienst.nl/wps/wcm/connect/nl/kindgebonden-budget/content/kan-ik-kindgebonden-budget-krijgen",
      },
      {
        label: "Officiële bron",
        title: "Staatscourant 2026, 43045 — bedragen kindgebonden budget 2027",
        description: "Wettelijk vastgestelde bedragen voor 2027.",
        href: "https://zoek.officielebekendmakingen.nl/stcrt-2026-43045.html",
      },
      {
        label: "Officiële bron",
        title: "Staatsblad 2024, 433 — afbouwpercentages",
        description: "Wettelijk vastgestelde afbouwpercentages (2027: 8,05%).",
        href: "https://zoek.officielebekendmakingen.nl/stb-2024-433.html",
      },
      {
        label: "Officiële bron",
        title: "Dienst Toeslagen — Maximaal vermogen kindgebonden budget",
        description: "Vermogensgrenzen voor kindgebonden budget 2027.",
        href: "https://www.belastingdienst.nl/wps/wcm/connect/nl/kindgebonden-budget/content/maximaal-vermogen-kindgebonden-budget",
      },
    ],
  },
  {
    id: "vakantiegeld-2027",
    slug: "vakantiegeld-berekenen-2027",
    url: "/vakantiegeld-berekenen-2027/",
    title: "Vakantiegeld 2027 berekenen",
    shortTitle: "Vakantiegeld 2027",
    recommendationTitle: "Vakantiegeld 2027 berekenen",
    description:
      "Bereken je bruto vakantiegeld en een netto-indicatie voor 2027 op basis van je bruto maandsalaris, opbouwperiode en loonheffingskorting. Gebaseerd op de officiële witte tabel bijzondere beloningen 2027.",
    shortDescription: "Bereken bruto en netto vakantiegeld voor 2027.",
    category: "Inkomen",
    iconKey: "sun",
    keywords: ["vakantiegeld 2027", "vakantiegeld berekenen 2027", "netto vakantiegeld 2027", "vakantiegeld", "bijzonder tarief vakantiegeld", "belasting vakantiegeld 2027"],
    intents: ["vakantiegeld berekenen 2027", "netto vakantiegeld berekenen", "hoeveel vakantiegeld krijg ik", "belasting vakantiegeld 2027", "bijzonder tarief vakantiegeld"],
    related: ["bruto-netto-2027", "salaris", "loonheffing"],
    difficulty: "beginner",
    country: "NL",
    language: "nl",
    status: "active",
    year: 2027,
    featured: false,
    popular: false,
    isNew: true,
    badge: "Nieuw",
    lastUpdated: "2027-01-01",
    question: "Hoeveel vakantiegeld krijg ik netto in 2027?",
    quickLinkLabel: "Vakantiegeld 2027",
    seo: {
      title: "Vakantiegeld 2027 berekenen – bruto en netto | Calculatieloket",
      description:
        "Bereken je bruto vakantiegeld en een netto-indicatie voor 2027. Gebaseerd op de officiële witte tabel bijzondere beloningen 2027 van de Belastingdienst.",
    },
    schema: {
      howTo: {
        name: "Vakantiegeld 2027 berekenen",
        description: "Stappen om een indicatie van je bruto en netto vakantiegeld in 2027 te berekenen.",
        totalTime: "PT1M",
        steps: [
          { name: "Vul je bruto maandsalaris in", text: "Voer je bruto maandsalaris exclusief vakantiegeld in." },
          { name: "Geef de opbouwperiode aan", text: "Geef aan over hoeveel maanden je vakantiegeld opbouwt." },
          { name: "Controleer het percentage", text: "Het standaardpercentage is 8%. Pas dit aan als jouw cao afwijkt." },
          { name: "Geef eventueel het jaarloon bijzondere beloningen op", text: "Vul het jaarloon van je loonstrook in voor een nauwkeuriger tarief." },
          { name: "Bekijk de indicatie", text: "De calculator toont bruto vakantiegeld, loonheffing en een netto-indicatie." },
        ],
      },
    },
    officialSources: [
      {
        label: "Officiële bron",
        title: "Witte tabel bijzondere beloningen 2027",
        description: "Officiële tabel voor de loonheffing over bijzondere beloningen.",
        href: "https://download.belastingdienst.nl/belastingdienst/dl/rekenhulpen/loonheffing/2027/v01/pdf/wit_bb_nl_std_20270101.pdf",
      },
      {
        label: "Officiële bron",
        title: "Belastingdienst — Loonheffingen 2027",
        description: "Tarieven en percentages voor de loonheffingen in 2027.",
        href: "https://www.belastingdienst.nl/wps/wcm/connect/bldcontentnl/berichten/nieuws/tarieven-bedragen-percentages-loonheffingen-2027",
      },
      {
        label: "Officiële bron",
        title: "Rijksoverheid — Vakantiegeld",
        description: "Uitleg over de hoogte van het vakantiegeld.",
        href: "https://www.rijksoverheid.nl/themas/werk/vakantiedagen-en-vakantiegeld/vakantiegeld/vraag-en-antwoord/vakantiedagen-en-vakantiegeld/hoe-hoog-is-mijn-vakantiegeld",
      },
    ],
  },
  {
    id: "loonheffing-2027",
    slug: "loonheffing-berekenen-2027",
    url: "/loonheffing-berekenen-2027/",
    title: "Loonheffing berekenen 2027",
    shortTitle: "Loonheffing 2027",
    recommendationTitle: "Loonheffing 2027 berekenen",
    description:
      "Bereken een indicatie van de maandelijkse loonheffing in 2027 op basis van je fiscale maandloon. Met en zonder loonheffingskorting, gebaseerd op de officiële witte maandloontabel 2027.",
    shortDescription: "Bereken de loonheffing over je fiscale maandloon in 2027.",
    category: "Inkomen",
    iconKey: "wallet",
    keywords: ["loonheffing 2027", "loonheffing berekenen 2027", "loonbelasting 2027", "witte maandloontabel 2027", "fiscaal maandloon", "loonheffingskorting 2027"],
    intents: ["loonheffing berekenen 2027", "hoeveel loonheffing betaal ik", "loonbelasting maand 2027", "fiscaal loon berekenen", "loonheffing zonder loonheffingskorting"],
    related: ["bruto-netto-2027", "vakantiegeld-2027", "salaris"],
    difficulty: "beginner",
    country: "NL",
    language: "nl",
    status: "active",
    year: 2027,
    featured: false,
    popular: false,
    isNew: true,
    badge: "Nieuw",
    lastUpdated: "2027-01-01",
    question: "Hoeveel loonheffing wordt ingehouden op mijn fiscale maandloon in 2027?",
    quickLinkLabel: "Loonheffing 2027",
    seo: {
      title: "Loonheffing berekenen 2027 – fiscaal maandloon | Calculatieloket",
      description:
        "Bereken een indicatie van de loonheffing in 2027 op basis van je fiscale maandloon. Met en zonder loonheffingskorting, gebaseerd op de officiële witte maandloontabel 2027.",
    },
    schema: {
      howTo: {
        name: "Loonheffing 2027 berekenen",
        description: "Stappen om een indicatie van de maandelijkse loonheffing in 2027 te berekenen.",
        totalTime: "PT1M",
        steps: [
          { name: "Zoek je fiscale maandloon op", text: "Neem het loon voor de loonheffing van je loonstrook, niet je contractuele brutoloon." },
          { name: "Vul het fiscale maandloon in", text: "Voer het bedrag in dat je werkgever als grondslag voor de loonheffing gebruikt." },
          { name: "Geef de loonheffingskorting aan", text: "Kies of je werkgever de loonheffingskorting toepast." },
          { name: "Bekijk de indicatie", text: "De calculator toont de inhouding met en zonder loonheffingskorting en het verschil." },
        ],
      },
    },
    officialSources: [
      {
        label: "Officiële bron",
        title: "Witte maandloontabel 2027",
        description: "Officiële tabel voor de loonheffing per maand (Nederland, Standaard).",
        href: "https://download.belastingdienst.nl/belastingdienst/dl/rekenhulpen/loonheffing/2027/v01/pdf/wit_mnd_nl_std_20270101.pdf",
      },
      {
        label: "Officiële bron",
        title: "Belastingdienst — Hulpmiddel loonbelastingtabellen",
        description: "Overzicht van de officiële loonbelastingtabellen.",
        href: "https://www.belastingdienst.nl/wps/wcm/connect/nl/personeel-en-loon/content/hulpmiddel-loonbelastingtabellen",
      },
      {
        label: "Officiële bron",
        title: "Rekenvoorschriften geautomatiseerde loonadministratie",
        description: "Officiële rekenregels voor de loonheffing.",
        href: "https://www.belastingdienst.nl/wps/wcm/connect/bldcontentnl/themaoverstijgend/brochures_en_publicaties/rekenvoorschriften-voor-de-geautomatiseerde-loonadministratie",
      },
    ],
  },
  {
    id: "hypotheek",
    slug: "hypotheek-calculator",
    url: "/hypotheek-calculator/",
    title: "Hypotheek calculator",
    shortTitle: "Hypotheek berekenen",
    recommendationTitle: "Hypotheek berekenen",
    description: "Bereken een indicatie van je maximale hypotheek, maandlasten en totale rentekosten op basis van je inkomen en rente. Geen officiële offerte.",
    shortDescription: "Wat kan je maximaal lenen en wat zijn je maandlasten?",
    category: "Wonen",
    iconKey: "house",
    keywords: ["hypotheek", "huis", "woning", "wonen", "maximale hypotheek", "lenen", "maandlasten"],
    intents: ["huis kopen", "eerste huis", "woning kopen", "huis", "woning", "hypotheek"],
    related: ["bruto-netto", "salaris", "toeslagen", "zzp"],
    difficulty: "beginner",
    country: "NL",
    language: "nl",
    status: "active",
    year: 2026,
    featured: true,
    popular: true,
    isNew: false,
    badge: "Populair",
    lastUpdated: "2026-11-20",
    question: "Wat kan ik maximaal lenen?",
    quickLinkLabel: "Hypotheek",
    seo: {
      title: "Hypotheek maandlasten berekenen 2026 | Bruto en netto",
      description: "Bereken indicatieve bruto en netto hypotheeklasten, je maximale hypotheek en rentekosten. Met uitleg, voorbeelden en duidelijke aannames voor 2026.",
    },
    schema: {
      howTo: {
        name: "Hypotheek berekenen op basis van inkomen",
        description: "Stappen om een indicatie van je maximale hypotheek en maandlasten te berekenen.",
        totalTime: "PT1M",
        steps: [
          { name: "Vul je bruto jaarinkomen in", text: "Voer je bruto jaarinkomen in, inclusief vakantiegeld." },
          { name: "Vul de hypotheekrente in", text: "Voer een actuele voorbeeldrente in, bijvoorbeeld 3,8%." },
          { name: "Kies de looptijd", text: "Selecteer 10, 20 of 30 jaar." },
          { name: "Voeg eventueel een partner inkomen toe", text: "Zet de partner-toggle aan en vul het tweede inkomen in." },
          { name: "Bekijk je hypotheekindicatie", text: "De calculator toont het maximale hypotheekbedrag, bruto en netto maandlasten." },
        ],
      },
    },
    officialSources: [
      {
        label: "Onafhankelijke bron",
        title: "Nibud — Budgetvoorlichting",
        description: "Informatie over verantwoord lenen en hypotheeklasten.",
        href: "https://www.nibud.nl",
      },
      {
        label: "Officiële bron",
        title: "Rijksoverheid — Hypotheek",
        description: "Algemene informatie over hypotheken en regelgeving.",
        href: "https://www.rijksoverheid.nl/hypotheek",
      },
    ],
  },
  {
    id: "zzp",
    slug: "zzp-calculator",
    url: "/zzp-calculator/",
    title: "ZZP calculator",
    shortTitle: "ZZP uurtarief",
    recommendationTitle: "ZZP uurtarief berekenen",
    description:
      "Bereken als zzp'er in 2026 je benodigde uurtarief, jaaromzet, inkomstenbelasting en netto inkomen. Inclusief ondernemersaftrek en MKB-winstvrijstelling.",
    shortDescription: "Van gewenst netto inkomen naar benodigd uurtarief.",
    category: "Ondernemen",
    iconKey: "person",
    keywords: ["zzp", "zelfstandig", "ondernemer", "uurtarief", "freelancer", "inkomen"],
    intents: ["minder belasting", "zzper", "zzp", "zelfstandig", "ondernemer", "freelancer", "uurtarief"],
    related: ["btw", "bruto-netto", "hypotheek", "toeslagen", "auto-importkosten"],
    difficulty: "intermediate",
    country: "NL",
    language: "nl",
    status: "active",
    year: 2026,
    featured: true,
    popular: false,
    isNew: false,
    badge: "Voor ondernemers",
    lastUpdated: "2026-07-02",
    question: "Wat moet ik als zzp'er vragen?",
    quickLinkLabel: "ZZP uurtarief",
    seo: {
      title: "ZZP Calculator 2026 — Uurtarief en netto inkomen | Calculatieloket.nl",
      description:
        "Bereken als zzp'er in 2026 je benodigde uurtarief, jaaromzet, inkomstenbelasting en netto inkomen. Inclusief ondernemersaftrek en MKB-winstvrijstelling.",
    },
    schema: {
      howTo: {
        name: "ZZP uurtarief berekenen in 2026",
        description: "Stappen om als zzp'er je benodigde uurtarief en jaaromzet te berekenen.",
        totalTime: "PT1M",
        steps: [
          { name: "Vul je gewenste netto inkomen in", text: "Voer in hoeveel netto je per maand wilt verdienen." },
          { name: "Vul je werkdagen en uren in", text: "Geef het aantal factureerbare dagen per jaar en uren per dag op." },
          { name: "Vul kosten en pensioen in", text: "Voer zakelijke kosten en pensioenreservering per maand in." },
          { name: "Kies je aftrekposten", text: "Zet zelfstandigenaftrek, startersaftrek en MKB-winstvrijstelling aan of uit." },
          { name: "Bekijk je uurtarief", text: "De calculator toont het benodigde uurtarief en jaaromzet." },
        ],
      },
    },
    officialSources: [
      {
        label: "Officiële bron",
        title: "Belastingdienst — Zelfstandigenaftrek 2026",
        description: "Actuele regels voor zelfstandigenaftrek en startersaftrek.",
        href: "https://www.belastingdienst.nl/wps/wcm/connect/bldcontentnl/belastingdienst/zakelijk/winst/inkomstenbelasting/veranderingen-inkomstenbelasting-2026/ondernemersaftrek-2026/zelfstandigenaftrek-2026",
      },
      {
        label: "Officiële bron",
        title: "Ondernemersplein — MKB-winstvrijstelling",
        description: "Informatie over de MKB-winstvrijstelling voor ondernemers.",
        href: "https://ondernemersplein.overheid.nl/subsidies-en-regelingen/mkb-winstvrijstelling/",
      },
    ],
  },
  {
    id: "zzp-uurtarief-2027",
    slug: "zzp-uurtarief-berekenen-2027",
    url: "/zzp-uurtarief-berekenen-2027/",
    title: "ZZP-uurtarief berekenen 2027",
    shortTitle: "ZZP-uurtarief 2027",
    recommendationTitle: "ZZP-uurtarief 2027 berekenen",
    description:
      "Bereken welk uurtarief exclusief btw je als zzp'er in 2027 nodig hebt voor je gewenste netto inkomen. Inclusief zelfstandigenaftrek, startersaftrek, mkb-winstvrijstelling en Zvw.",
    shortDescription: "Van gewenst netto inkomen naar benodigd uurtarief in 2027.",
    category: "Ondernemen",
    iconKey: "person",
    keywords: ["zzp uurtarief 2027", "uurtarief berekenen 2027", "zzp tarief 2027", "freelance uurtarief 2027", "zelfstandigenaftrek 2027", "mkb-winstvrijstelling 2027"],
    intents: ["uurtarief berekenen 2027", "welk uurtarief vragen zzp", "zzp uurtarief berekenen 2027", "freelance tarief 2027", "zelfstandigenaftrek 2027"],
    related: ["zzp", "bruto-netto-2027", "btw"],
    difficulty: "intermediate",
    country: "NL",
    language: "nl",
    status: "active",
    year: 2027,
    featured: false,
    popular: false,
    isNew: true,
    badge: "Nieuw",
    lastUpdated: "2027-01-01",
    question: "Welk uurtarief moet ik als zzp'er in 2027 vragen?",
    quickLinkLabel: "ZZP-uurtarief 2027",
    seo: {
      title: "ZZP-uurtarief berekenen 2027 – tarief voor je netto inkomen | Calculatieloket",
      description:
        "Bereken welk uurtarief je als zzp'er in 2027 nodig hebt voor je gewenste netto inkomen. Rekening houdend met zelfstandigenaftrek, mkb-winstvrijstelling en Zvw.",
    },
    schema: {
      howTo: {
        name: "ZZP-uurtarief 2027 berekenen",
        description: "Stappen om het benodigde uurtarief voor je gewenste netto inkomen als zzp'er in 2027 te berekenen.",
        totalTime: "PT1M",
        steps: [
          { name: "Vul je gewenste netto inkomen in", text: "Geef aan welk netto privé-inkomen je per maand wilt." },
          { name: "Geef je uren en declarabel percentage aan", text: "Vul werkweken, werkuren en het declarabel percentage in." },
          { name: "Vul je zakelijke kosten in", text: "Geef de jaarlijkse zakelijke kosten exclusief verrekenbare btw op." },
          { name: "Geef de ondernemersregelingen aan", text: "Kies of je aan de voorwaarden voor zelfstandigenaftrek en startersaftrek voldoet." },
          { name: "Bekijk het benodigde uurtarief", text: "De calculator toont het benodigde uurtarief en de opbouw van de berekening." },
        ],
      },
    },
    officialSources: [
      {
        label: "Officiële bron",
        title: "Belastingdienst — Ondernemersaftrek en investeringsaftrek 2027",
        description: "Zelfstandigenaftrek, startersaftrek en mkb-winstvrijstelling 2027.",
        href: "https://www.belastingdienst.nl/wps/wcm/connect/fisin/fisin2027/ondernemersaftrek_en_investeringsaftrek",
      },
      {
        label: "Officiële bron",
        title: "Belastingdienst — Inkomensafhankelijke bijdrage Zvw 2027",
        description: "Percentage en maximumbijdrage-inkomen Zvw 2027.",
        href: "https://www.belastingdienst.nl/wps/wcm/connect/fisin/fisin2027/inkomensafhankelijke_bijdrage_zorgverzekeringswet",
      },
      {
        label: "Officiële bron",
        title: "Belastingdienst — Afbouw tarief aftrekposten",
        description: "Tariefsaanpassing aftrekposten bij een hoog inkomen.",
        href: "https://www.belastingdienst.nl/wps/wcm/connect/nl/aftrek-en-kortingen/content/afbouw-tarief-aftrekposten-bij-hoog-inkomen",
      },
    ],
  },
  {
    id: "auto-importkosten",
    slug: "auto-importkosten-berekenen",
    url: "/auto-importkosten-berekenen/",
    title: "Auto importkosten berekenen",
    shortTitle: "Auto importkosten",
    recommendationTitle: "Auto importkosten",
    description:
      "Bereken een indicatie van de kosten om een auto of camper te importeren naar Nederland. Inclusief bpm, RDW, transport, keuring en kenteken.",
    shortDescription: "Alle kosten voor het importeren van een auto op een rij.",
    category: "Auto",
    secondaryCategories: ["Ondernemen"],
    iconKey: "car",
    keywords: ["auto", "import", "importkosten", "duitsland", "bpm", "rdw", "auto importeren"],
    intents: ["duitse auto", "auto uit duitsland", "auto importeren", "import auto"],
    related: ["btw", "zzp", "bruto-netto", "hypotheek"],
    difficulty: "intermediate",
    country: "NL",
    language: "nl",
    status: "active",
    year: 2026,
    featured: true,
    popular: false,
    isNew: true,
    badge: "Nieuw",
    lastUpdated: "2026-07-01",
    question: "Wat kost een auto importeren?",
    quickLinkLabel: "Auto import",
    seo: {
      title: "Auto importkosten berekenen — Auto of camper importeren | Calculatieloket.nl",
      description:
        "Bereken een indicatie van de kosten om een auto of camper te importeren naar Nederland. Inclusief bpm, RDW, transport, keuring en kenteken.",
    },
    schema: {
      howTo: {
        name: "Auto importkosten berekenen",
        description: "Stappen om een indicatie te krijgen van de kosten voor het importeren van een auto of camper naar Nederland.",
        totalTime: "PT2M",
        steps: [
          { name: "Kies voertuigtype en aankoopland", text: "Selecteer auto of camper en het land waar je het voertuig koopt." },
          { name: "Vul de aankoopprijs in", text: "Voer het bedrag in dat je in het buitenland voor het voertuig betaalt." },
          { name: "Vul de geschatte bpm in", text: "Gebruik de officiële bpm-tool van de Belastingdienst om een inschatting te maken." },
          { name: "Vul transport, RDW en keuringskosten in", text: "Voer de verwachte kosten voor transport, kenteken, keuring en exportkenteken in." },
          { name: "Bekijk de totale importkosten", text: "De calculator toont een indicatie van de totale kosten, inclusief een vergelijking met een Nederlandse prijs." },
        ],
      },
    },
    officialSources: [
      {
        label: "RDW",
        title: "Voertuig invoeren vanuit een Europees land",
        description: "Stappen en eisen voor het invoeren van een voertuig uit de EU.",
        href: "https://www.rdw.nl/invoeren-exporteren-doorvoeren/invoeren-binnen-europa",
      },
      {
        label: "RDW",
        title: "Invoeren, exporteren of doorvoeren",
        description: "Overzicht van de RDW-procedures rond in- en uitvoer van voertuigen.",
        href: "https://www.rdw.nl/invoeren-exporteren-doorvoeren",
      },
      {
        label: "Belastingdienst",
        title: "Bpm",
        description: "Algemene informatie over de bpm bij voertuigen.",
        href: "https://www.belastingdienst.nl/wps/wcm/connect/nl/bpm/bpm",
      },
      {
        label: "Belastingdienst",
        title: "Aangifte bpm bij aanvraag Nederlands kenteken",
        description: "Hoe je bpm-aangifte doet bij een aanvraag voor een Nederlands kenteken.",
        href: "https://www.belastingdienst.nl/wps/wcm/connect/nl/bpm/content/online-aangifte-bpm",
      },
      {
        label: "Belastingdienst",
        title: "Hoe kan ik de bpm berekenen?",
        description: "Uitleg over het berekenen van de bpm.",
        href: "https://www.belastingdienst.nl/wps/wcm/connect/nl/bpm/content/hoe-bpm-berekenen",
      },
      {
        label: "Belastingdienst",
        title: "Bpm berekenen voor een personenauto",
        description: "Berekeningswijze van de bpm voor personenauto's.",
        href: "https://www.belastingdienst.nl/wps/wcm/connect/nl/bpm/content/personenauto-bpm-tarief-berekenen",
      },
      {
        label: "Belastingdienst",
        title: "Hoe bereken ik de bpm voor een kampeerauto?",
        description: "Berekeningswijze van de bpm voor kampeerauto's.",
        href: "https://www.belastingdienst.nl/wps/wcm/connect/nl/bpm/content/kampeerauto-bpm-tarief-berekenen",
      },
      {
        label: "Rijksoverheid",
        title: "Auto uit het buitenland importeren",
        description: "Algemene uitleg over het importeren van een auto naar Nederland.",
        href: "https://www.rijksoverheid.nl/vraag-en-antwoord/auto/hoe-kan-ik-een-auto-uit-het-buitenland-in-nederland-importeren-invoeren",
      },
    ],
  },
  {
    id: "btw",
    slug: "btw-calculator",
    url: "/btw-calculator/",
    title: "BTW calculator",
    shortTitle: "BTW berekenen",
    recommendationTitle: "BTW Calculator",
    description: "Bereken btw inclusief of exclusief met 21%, 9% of 0% tarief. Zie direct bedrag exclusief, btw-bedrag en inclusief. Gebaseerd op Belastingdienst tarieven.",
    shortDescription: "Bereken 21%, 9% of 0% btw, exclusief en inclusief.",
    category: "Belasting",
    iconKey: "calc",
    keywords: ["btw", "belasting", "21", "9", "exclusief", "inclusief", "omrekenen"],
    intents: ["minder belasting", "btw", "belasting", "btw berekenen"],
    related: ["btw-terugrekenen", "btw-inclusief-exclusief", "zzp", "auto-importkosten"],
    difficulty: "beginner",
    country: "NL",
    language: "nl",
    status: "active",
    year: 2026,
    featured: true,
    popular: true,
    isNew: false,
    badge: "Populair",
    lastUpdated: "2026-07-01",
    question: "Hoeveel btw moet ik berekenen?",
    quickLinkLabel: "BTW",
    seo: {
      title: "BTW Calculator — Bereken 21%, 9% en 0% btw | Calculatieloket.nl",
      description: "Bereken btw inclusief of exclusief met 21%, 9% of 0% tarief. Zie direct bedrag exclusief, btw-bedrag en inclusief. Gebaseerd op Belastingdienst tarieven.",
    },
    schema: {
      howTo: {
        name: "BTW berekenen over een bedrag",
        description: "Stappen om btw te berekenen over een bedrag in 2026.",
        totalTime: "PT30S",
        steps: [
          { name: "Vul het bedrag in", text: "Voer het bedrag in waarover je btw wilt berekenen." },
          { name: "Kies het btw-tarief", text: "Selecteer 21%, 9% of 0% btw." },
          { name: "Kies de richting", text: "Kies of je van exclusief naar inclusief wilt rekenen, of andersom." },
          { name: "Bekijk het resultaat", text: "De calculator toont het bedrag exclusief, het btw-bedrag en het bedrag inclusief." },
        ],
      },
    },
    officialSources: [
      {
        label: "Officiële bron",
        title: "Belastingdienst — BTW-tarieven",
        description: "Actuele btw-tarieven: 21%, 9% en 0%.",
        href: "https://www.belastingdienst.nl/wps/wcm/connect/bldcontentnl/belastingdienst/zakelijk/btw/btw_berekenen_aan_uw_klanten/btw_berekenen/btw_tarief/btw_tarief",
      },
      {
        label: "Officiële bron",
        title: "Belastingdienst — Rekenvoorbeeld btw berekenen",
        description: "Voorbeelden van btw berekenen inclusief en exclusief.",
        href: "https://www.belastingdienst.nl/wps/wcm/connect/bldcontentnl/belastingdienst/zakelijk/btw/btw_berekenen_aan_uw_klanten/btw_berekenen/rekenvoorbeeld_btw_berekenen",
      },
    ],
  },
  {
    id: "btw-terugrekenen",
    slug: "btw-terugrekenen",
    url: "/btw-terugrekenen/",
    title: "BTW terugrekenen",
    shortTitle: "BTW terugrekenen",
    recommendationTitle: "BTW terugrekenen",
    description: "Reken btw terug van inclusief naar exclusief. Kies 21%, 9% of 0% btw en zie direct het exclusieve bedrag en het btw-bedrag. Gebaseerd op officiële tarieven.",
    shortDescription: "Reken snel een inclusief bedrag om naar exclusief.",
    category: "Belasting",
    iconKey: "percent",
    keywords: ["btw", "terugrekenen", "inclusief", "exclusief", "belasting"],
    intents: ["minder belasting", "btw terugrekenen", "inclusief exclusief"],
    related: ["btw", "btw-inclusief-exclusief", "zzp", "auto-importkosten"],
    difficulty: "beginner",
    country: "NL",
    language: "nl",
    status: "active",
    year: 2026,
    featured: false,
    popular: false,
    isNew: false,
    lastUpdated: "2026-07-02",
    seo: {
      title: "BTW terugrekenen — van inclusief naar exclusief | Calculatieloket.nl",
      description: "Reken btw terug van inclusief naar exclusief. Kies 21%, 9% of 0% btw en zie direct het exclusieve bedrag en het btw-bedrag. Gebaseerd op officiële tarieven.",
    },
    schema: {
      howTo: {
        name: "BTW terugrekenen van inclusief naar exclusief",
        description: "Stappen om btw terug te rekenen van een inclusief bedrag naar een exclusief bedrag.",
        totalTime: "PT30S",
        steps: [
          { name: "Vul het bedrag inclusief btw in", text: "Voer het totaalbedrag inclusief btw in." },
          { name: "Kies het btw-tarief", text: "Selecteer 21%, 9% of 0% btw." },
          { name: "Bekijk het exclusieve bedrag", text: "De calculator toont het bedrag exclusief btw en het btw-bedrag." },
        ],
      },
    },
    officialSources: [
      {
        label: "Officiële bron",
        title: "Belastingdienst — BTW-tarieven",
        description: "Actuele btw-tarieven: 21%, 9% en 0%.",
        href: "https://www.belastingdienst.nl/wps/wcm/connect/bldcontentnl/belastingdienst/zakelijk/btw/btw_berekenen_aan_uw_klanten/btw_berekenen/btw_tarief/btw_tarief",
      },
      {
        label: "Officiële bron",
        title: "Belastingdienst — Rekenvoorbeeld btw berekenen",
        description: "Voorbeelden van btw berekenen inclusief en exclusief.",
        href: "https://www.belastingdienst.nl/wps/wcm/connect/bldcontentnl/belastingdienst/zakelijk/btw/btw_berekenen_aan_uw_klanten/btw_berekenen/rekenvoorbeeld_btw_berekenen",
      },
    ],
  },
  {
    id: "btw-inclusief-exclusief",
    slug: "btw-inclusief-exclusief",
    url: "/btw-inclusief-exclusief/",
    title: "BTW inclusief/exclusief",
    shortTitle: "BTW inclusief/exclusief",
    recommendationTitle: "BTW inclusief/exclusief",
    description: "Bereken btw inclusief en exclusief met 21%, 9% of 0% tarief. Zie direct bedrag exclusief, btw-bedrag en inclusief. Gebaseerd op Belastingdienst tarieven.",
    shortDescription: "Omrekenen in beide richtingen met alle gangbare tarieven.",
    category: "Belasting",
    iconKey: "switch",
    keywords: ["btw", "inclusief", "exclusief", "omrekenen", "belasting"],
    intents: ["minder belasting", "btw inclusief exclusief", "inclusief exclusief"],
    related: ["btw", "btw-terugrekenen", "zzp", "auto-importkosten"],
    difficulty: "beginner",
    country: "NL",
    language: "nl",
    status: "active",
    year: 2026,
    featured: false,
    popular: false,
    isNew: false,
    lastUpdated: "2026-11-20",
    seo: {
      title: "Inclusief en exclusief btw: verschil en berekening | Calculatieloket.nl",
      description: "Wat is het verschil tussen inclusief en exclusief btw? Bekijk formules, een bedragentabel en factuurvoorbeelden en reken direct om met 21%, 9% of 0%.",
    },
    schema: {
      howTo: {
        name: "Inclusief en exclusief btw berekenen",
        description: "Stappen om btw te berekenen tussen exclusief en inclusief bedragen.",
        totalTime: "PT30S",
        steps: [
          { name: "Vul het bedrag in", text: "Voer het bedrag in dat je wilt omrekenen." },
          { name: "Kies de richting", text: "Kies of je van exclusief naar inclusief of andersom wilt rekenen." },
          { name: "Kies het btw-tarief", text: "Selecteer 21%, 9% of 0% btw." },
          { name: "Bekijk beide bedragen", text: "De calculator toont het bedrag exclusief, het btw-bedrag en het bedrag inclusief." },
        ],
      },
    },
    officialSources: [
      {
        label: "Officiële bron",
        title: "Belastingdienst — BTW-tarieven",
        description: "Actuele btw-tarieven: 21%, 9% en 0%.",
        href: "https://www.belastingdienst.nl/wps/wcm/connect/bldcontentnl/belastingdienst/zakelijk/btw/btw_berekenen_aan_uw_klanten/btw_berekenen/btw_tarief/btw_tarief",
      },
      {
        label: "Officiële bron",
        title: "Belastingdienst — Rekenvoorbeeld btw berekenen",
        description: "Voorbeelden van btw berekenen inclusief en exclusief.",
        href: "https://www.belastingdienst.nl/wps/wcm/connect/bldcontentnl/belastingdienst/zakelijk/btw/btw_berekenen_aan_uw_klanten/btw_berekenen/rekenvoorbeeld_btw_berekenen",
      },
    ],
  },
  {
    id: "btw-21-procent",
    slug: "btw-21-procent-berekenen",
    url: "/btw-21-procent-berekenen/",
    title: "BTW 21 procent berekenen",
    shortTitle: "21% BTW",
    description: "Bereken eenvoudig 21% btw over elk bedrag. Zie direct bedrag exclusief, btw-bedrag en inclusief. Gebaseerd op het hoge btw-tarief van de Belastingdienst.",
    shortDescription: "Bereken snel 21% btw over een bedrag.",
    category: "Belasting",
    iconKey: "percent",
    keywords: ["btw", "21", "21 procent", "btw berekenen", "exclusief", "inclusief", "hoog tarief"],
    intents: ["btw 21 procent berekenen", "21 procent btw", "hoog btw tarief"],
    related: ["btw", "btw-terugrekenen", "btw-inclusief-exclusief"],
    difficulty: "beginner",
    country: "NL",
    language: "nl",
    status: "deprecated",
    year: 2026,
    featured: false,
    popular: false,
    isNew: true,
    badge: "Nieuw",
    lastUpdated: "2026-07-27",
    seo: {
      title: "BTW 21 procent berekenen — Hoog tarief | Calculatieloket.nl",
      description: "Bereken eenvoudig 21% btw over elk bedrag. Zie direct bedrag exclusief, btw-bedrag en inclusief. Gebaseerd op het hoge btw-tarief van de Belastingdienst.",
    },
    schema: {
      howTo: {
        name: "21% btw berekenen",
        description: "Stappen om 21% btw te berekenen over een bedrag.",
        totalTime: "PT30S",
        steps: [
          { name: "Vul het bedrag in", text: "Voer het bedrag in waarover je 21% btw wilt berekenen." },
          { name: "Bekijk het resultaat", text: "De calculator toont het bedrag exclusief, het btw-bedrag en het bedrag inclusief." },
        ],
      },
    },
    officialSources: [
      {
        label: "Officiële bron",
        title: "Belastingdienst — BTW-tarieven",
        description: "Actuele btw-tarieven: 21%, 9% en 0%.",
        href: "https://www.belastingdienst.nl/wps/wcm/connect/bldcontentnl/belastingdienst/zakelijk/btw/btw_berekenen_aan_uw_klanten/btw_berekenen/btw_tarief/btw_tarief",
      },
      {
        label: "Officiële bron",
        title: "Belastingdienst — Rekenvoorbeeld btw berekenen",
        description: "Voorbeelden van btw berekenen inclusief en exclusief.",
        href: "https://www.belastingdienst.nl/wps/wcm/connect/bldcontentnl/belastingdienst/zakelijk/btw/btw_berekenen_aan_uw_klanten/btw_berekenen/rekenvoorbeeld_btw_berekenen",
      },
    ],
  },
  {
    id: "btw-9-procent",
    slug: "btw-9-procent-berekenen",
    url: "/btw-9-procent-berekenen/",
    title: "BTW 9 procent berekenen",
    shortTitle: "9% BTW",
    description: "Bereken eenvoudig 9% btw over elk bedrag. Zie direct bedrag exclusief, btw-bedrag en inclusief. Gebaseerd op het lage btw-tarief van de Belastingdienst.",
    shortDescription: "Bereken snel 9% btw over een bedrag.",
    category: "Belasting",
    iconKey: "percent",
    keywords: ["btw", "9", "9 procent", "btw berekenen", "exclusief", "inclusief", "laag tarief"],
    intents: ["btw 9 procent berekenen", "9 procent btw", "laag btw tarief"],
    related: ["btw", "btw-terugrekenen", "btw-inclusief-exclusief"],
    difficulty: "beginner",
    country: "NL",
    language: "nl",
    status: "deprecated",
    year: 2026,
    featured: false,
    popular: false,
    isNew: true,
    badge: "Nieuw",
    lastUpdated: "2026-07-27",
    seo: {
      title: "BTW 9 procent berekenen — Laag tarief | Calculatieloket.nl",
      description: "Bereken eenvoudig 9% btw over elk bedrag. Zie direct bedrag exclusief, btw-bedrag en inclusief. Gebaseerd op het lage btw-tarief van de Belastingdienst.",
    },
    schema: {
      howTo: {
        name: "9% btw berekenen",
        description: "Stappen om 9% btw te berekenen over een bedrag.",
        totalTime: "PT30S",
        steps: [
          { name: "Vul het bedrag in", text: "Voer het bedrag in waarover je 9% btw wilt berekenen." },
          { name: "Bekijk het resultaat", text: "De calculator toont het bedrag exclusief, het btw-bedrag en het bedrag inclusief." },
        ],
      },
    },
    officialSources: [
      {
        label: "Officiële bron",
        title: "Belastingdienst — BTW-tarieven",
        description: "Actuele btw-tarieven: 21%, 9% en 0%.",
        href: "https://www.belastingdienst.nl/wps/wcm/connect/bldcontentnl/belastingdienst/zakelijk/btw/btw_berekenen_aan_uw_klanten/btw_berekenen/btw_tarief/btw_tarief",
      },
      {
        label: "Officiële bron",
        title: "Belastingdienst — Rekenvoorbeeld btw berekenen",
        description: "Voorbeelden van btw berekenen inclusief en exclusief.",
        href: "https://www.belastingdienst.nl/wps/wcm/connect/bldcontentnl/belastingdienst/zakelijk/btw/btw_berekenen_aan_uw_klanten/btw_berekenen/rekenvoorbeeld_btw_berekenen",
      },
    ],
  },
  {
    id: "btw-van-bedrag-afhalen",
    slug: "btw-van-bedrag-afhalen",
    url: "/btw-van-bedrag-afhalen/",
    title: "BTW van bedrag afhalen",
    shortTitle: "BTW afhalen",
    description: "Haal btw van een totaalbedrag af. Reken inclusief btw om naar exclusief btw en zie direct het btw-bedrag. Gebaseerd op de officiële tarieven.",
    shortDescription: "BTW van een totaalbedrag afhalen.",
    category: "Belasting",
    iconKey: "percent",
    keywords: ["btw", "afhalen", "van bedrag afhalen", "inclusief", "exclusief", "terugrekenen"],
    intents: ["btw van bedrag afhalen", "btw eraf halen", "btw uithalen"],
    related: ["btw-terugrekenen", "btw", "btw-inclusief-exclusief"],
    difficulty: "beginner",
    country: "NL",
    language: "nl",
    status: "deprecated",
    year: 2026,
    featured: false,
    popular: false,
    isNew: true,
    badge: "Nieuw",
    lastUpdated: "2026-07-27",
    seo: {
      title: "BTW van bedrag afhalen — Inclusief naar exclusief | Calculatieloket.nl",
      description: "Haal btw van een totaalbedrag af. Reken inclusief btw om naar exclusief btw en zie direct het btw-bedrag. Gebaseerd op de officiële tarieven.",
    },
    schema: {
      howTo: {
        name: "BTW van een bedrag afhalen",
        description: "Stappen om btw van een inclusief bedrag af te halen.",
        totalTime: "PT30S",
        steps: [
          { name: "Vul het totaalbedrag in", text: "Voer het bedrag inclusief btw in." },
          { name: "Kies het btw-tarief", text: "Selecteer 21%, 9% of 0% btw." },
          { name: "Bekijk het exclusieve bedrag", text: "De calculator toont het bedrag exclusief btw en het btw-bedrag." },
        ],
      },
    },
    officialSources: [
      {
        label: "Officiële bron",
        title: "Belastingdienst — BTW-tarieven",
        description: "Actuele btw-tarieven: 21%, 9% en 0%.",
        href: "https://www.belastingdienst.nl/wps/wcm/connect/bldcontentnl/belastingdienst/zakelijk/btw/btw_berekenen_aan_uw_klanten/btw_berekenen/btw_tarief/btw_tarief",
      },
      {
        label: "Officiële bron",
        title: "Belastingdienst — Rekenvoorbeeld btw berekenen",
        description: "Voorbeelden van btw berekenen inclusief en exclusief.",
        href: "https://www.belastingdienst.nl/wps/wcm/connect/bldcontentnl/belastingdienst/zakelijk/btw/btw_berekenen_aan_uw_klanten/btw_berekenen/rekenvoorbeeld_btw_berekenen",
      },
    ],
  },
  {
    id: "hoe-bereken-je-btw",
    slug: "hoe-bereken-je-btw",
    url: "/hoe-bereken-je-btw/",
    title: "Hoe bereken je btw?",
    shortTitle: "Btw berekenen",
    description: "Leer hoe je btw berekent inclusief en exclusief. Met voorbeelden, formules en een gratis rekenmachine. Gebaseerd op de Belastingdienst.",
    shortDescription: "Leer hoe je btw berekent met voorbeelden en formules.",
    category: "Belasting",
    iconKey: "calc",
    keywords: ["btw", "berekenen", "hoe", "formule", "uitleg", "inclusief", "exclusief"],
    intents: ["hoe bereken je btw", "hoe btw berekenen", "hoe reken je btw"],
    related: ["btw", "btw-21-procent", "btw-9-procent", "btw-terugrekenen", "btw-inclusief-exclusief"],
    difficulty: "beginner",
    country: "NL",
    language: "nl",
    status: "deprecated",
    year: 2026,
    featured: false,
    popular: false,
    isNew: true,
    badge: "Nieuw",
    lastUpdated: "2026-07-27",
    seo: {
      title: "Hoe bereken je btw? — Formule en voorbeelden | Calculatieloket.nl",
      description: "Leer hoe je btw berekent inclusief en exclusief. Met voorbeelden, formules en een gratis rekenmachine. Gebaseerd op de Belastingdienst.",
    },
    schema: {
      howTo: {
        name: "BTW berekenen",
        description: "Stappen om btw te berekenen inclusief en exclusief.",
        totalTime: "PT1M",
        steps: [
          { name: "Bepaal het bedrag", text: "Voer het bedrag in waarover je btw wilt berekenen." },
          { name: "Kies het tarief", text: "Selecteer 21%, 9% of 0% btw." },
          { name: "Kies de richting", text: "Bereken exclusief naar inclusief, of inclusief naar exclusief." },
          { name: "Bekijk het resultaat", text: "De calculator toont het exclusieve bedrag, het btw-bedrag en het inclusieve bedrag." },
        ],
      },
    },
    officialSources: [
      {
        label: "Officiële bron",
        title: "Belastingdienst — BTW-tarieven",
        description: "Actuele btw-tarieven: 21%, 9% en 0%.",
        href: "https://www.belastingdienst.nl/wps/wcm/connect/bldcontentnl/belastingdienst/zakelijk/btw/btw_berekenen_aan_uw_klanten/btw_berekenen/btw_tarief/btw_tarief",
      },
      {
        label: "Officiële bron",
        title: "Belastingdienst — Rekenvoorbeeld btw berekenen",
        description: "Voorbeelden van btw berekenen inclusief en exclusief.",
        href: "https://www.belastingdienst.nl/wps/wcm/connect/bldcontentnl/belastingdienst/zakelijk/btw/btw_berekenen_aan_uw_klanten/btw_berekenen/rekenvoorbeeld_btw_berekenen",
      },
    ],
  },
  {
    id: "btw-bedrag",
    slug: "btw-bedrag-berekenen",
    url: "/btw-bedrag-berekenen/",
    title: "BTW-bedrag berekenen",
    shortTitle: "BTW-bedrag",
    description: "Bereken het btw-bedrag over een exclusief bedrag. Kies 21%, 9% of 0% en zie direct hoeveel btw je moet berekenen. Gebaseerd op de Belastingdienst.",
    shortDescription: "Bereken het btw-bedrag over een exclusief bedrag.",
    category: "Belasting",
    iconKey: "percent",
    keywords: ["btw", "bedrag", "btw bedrag", "berekenen", "21", "9", "exclusief"],
    intents: ["btw bedrag berekenen", "hoeveel is de btw", "btw bedrag"],
    related: ["btw", "btw-terugrekenen", "btw-inclusief-exclusief"],
    difficulty: "beginner",
    country: "NL",
    language: "nl",
    status: "deprecated",
    year: 2026,
    featured: false,
    popular: false,
    isNew: true,
    badge: "Nieuw",
    lastUpdated: "2026-07-27",
    seo: {
      title: "BTW-bedrag berekenen — 21%, 9% en 0% | Calculatieloket.nl",
      description: "Bereken het btw-bedrag over een exclusief bedrag. Kies 21%, 9% of 0% en zie direct hoeveel btw je moet berekenen. Gebaseerd op de Belastingdienst.",
    },
    schema: {
      howTo: {
        name: "BTW-bedrag berekenen",
        description: "Stappen om het btw-bedrag over een exclusief bedrag te berekenen.",
        totalTime: "PT30S",
        steps: [
          { name: "Vul het exclusieve bedrag in", text: "Voer het bedrag exclusief btw in." },
          { name: "Kies het btw-tarief", text: "Selecteer 21%, 9% of 0% btw." },
          { name: "Bekijk het btw-bedrag", text: "De calculator toont het btw-bedrag en het totaal inclusief btw." },
        ],
      },
    },
    officialSources: [
      {
        label: "Officiële bron",
        title: "Belastingdienst — BTW-tarieven",
        description: "Actuele btw-tarieven: 21%, 9% en 0%.",
        href: "https://www.belastingdienst.nl/wps/wcm/connect/bldcontentnl/belastingdienst/zakelijk/btw/btw_berekenen_aan_uw_klanten/btw_berekenen/btw_tarief/btw_tarief",
      },
      {
        label: "Officiële bron",
        title: "Belastingdienst — Rekenvoorbeeld btw berekenen",
        description: "Voorbeelden van btw berekenen inclusief en exclusief.",
        href: "https://www.belastingdienst.nl/wps/wcm/connect/bldcontentnl/belastingdienst/zakelijk/btw/btw_berekenen_aan_uw_klanten/btw_berekenen/rekenvoorbeeld_btw_berekenen",
      },
    ],
  },
  {
    id: "exclusief-naar-inclusief",
    slug: "exclusief-naar-inclusief-btw",
    url: "/exclusief-naar-inclusief-btw/",
    title: "Exclusief naar inclusief btw",
    shortTitle: "Excl. → Incl. btw",
    description: "Reken eenvoudig exclusief btw om naar inclusief btw. Kies 21%, 9% of 0% en zie direct het totaalbedrag. Gebaseerd op de Belastingdienst.",
    shortDescription: "Reken exclusief btw om naar inclusief btw.",
    category: "Belasting",
    iconKey: "switch",
    keywords: ["btw", "exclusief", "inclusief", "excl naar incl", "exclusief naar inclusief", "omrekenen"],
    intents: ["exclusief naar inclusief btw", "excl naar incl btw", "btw erbij rekenen"],
    related: ["btw", "btw-terugrekenen", "btw-inclusief-exclusief"],
    difficulty: "beginner",
    country: "NL",
    language: "nl",
    status: "deprecated",
    year: 2026,
    featured: false,
    popular: false,
    isNew: true,
    badge: "Nieuw",
    lastUpdated: "2026-07-27",
    seo: {
      title: "Exclusief naar inclusief btw — 21%, 9% en 0% | Calculatieloket.nl",
      description: "Reken eenvoudig exclusief btw om naar inclusief btw. Kies 21%, 9% of 0% en zie direct het totaalbedrag. Gebaseerd op de Belastingdienst.",
    },
    schema: {
      howTo: {
        name: "Exclusief naar inclusief btw berekenen",
        description: "Stappen om een exclusief bedrag om te rekenen naar inclusief btw.",
        totalTime: "PT30S",
        steps: [
          { name: "Vul het exclusieve bedrag in", text: "Voer het bedrag exclusief btw in." },
          { name: "Kies het btw-tarief", text: "Selecteer 21%, 9% of 0% btw." },
          { name: "Bekijk het inclusieve bedrag", text: "De calculator toont het btw-bedrag en het totaal inclusief btw." },
        ],
      },
    },
    officialSources: [
      {
        label: "Officiële bron",
        title: "Belastingdienst — BTW-tarieven",
        description: "Actuele btw-tarieven: 21%, 9% en 0%.",
        href: "https://www.belastingdienst.nl/wps/wcm/connect/bldcontentnl/belastingdienst/zakelijk/btw/btw_berekenen_aan_uw_klanten/btw_berekenen/btw_tarief/btw_tarief",
      },
      {
        label: "Officiële bron",
        title: "Belastingdienst — Rekenvoorbeeld btw berekenen",
        description: "Voorbeelden van btw berekenen inclusief en exclusief.",
        href: "https://www.belastingdienst.nl/wps/wcm/connect/bldcontentnl/belastingdienst/zakelijk/btw/btw_berekenen_aan_uw_klanten/btw_berekenen/rekenvoorbeeld_btw_berekenen",
      },
    ],
  },
  {
    id: "nettoloon",
    slug: "nettoloon-2026",
    url: "/nettoloon-2026/",
    title: "Nettoloon 2026",
    shortTitle: "Nettoloon 2026",
    description: "Bereken je nettoloon in 2026. Zie direct hoeveel je netto per maand en per jaar overhoudt. Gebaseerd op Belastingdienst tarieven.",
    shortDescription: "Bereken je nettoloon in 2026.",
    category: "Inkomen",
    iconKey: "euro",
    keywords: ["nettoloon", "netto salaris", "nettoloon 2026", "bruto netto", "loon"],
    intents: ["nettoloon berekenen", "netto salaris", "hoeveel netto"],
    related: ["bruto-netto", "vakantiegeld", "hypotheek"],
    difficulty: "beginner",
    country: "NL",
    language: "nl",
    status: "deprecated",
    year: 2026,
    featured: false,
    popular: true,
    isNew: true,
    badge: "Nieuw",
    lastUpdated: "2026-07-27",
    seo: {
      title: "Nettoloon 2026 | Netto salaris berekenen | Calculatieloket.nl",
      description: "Bereken je nettoloon in 2026. Zie direct hoeveel je netto per maand en per jaar overhoudt. Gebaseerd op Belastingdienst tarieven.",
    },
    schema: {
      howTo: {
        name: "Nettoloon berekenen in 2026",
        description: "Stappen om je nettoloon in 2026 te berekenen.",
        totalTime: "PT1M",
        steps: [
          { name: "Vul je bruto maandsalaris in", text: "Voer je bruto maandsalaris in, inclusief vakantiegeld." },
          { name: "Vul je pensioenpremie in", text: "Voer het werknemersdeel van je pensioenpremie per maand in." },
          { name: "Pas loonheffingskorting toe", text: "Zet de loonheffingskorting aan als je deze bij je werkgever hebt." },
          { name: "Bekijk je nettoloon", text: "De calculator toont je nettoloon per maand en per jaar." },
        ],
      },
    },
    officialSources: [
      {
        label: "Officiële bron",
        title: "Belastingdienst — Box 1 tarieven 2026",
        description: "Actuele tarieven en schijven voor de inkomstenbelasting.",
        href: "https://www.belastingdienst.nl/wps/wcm/connect/bldcontentnl/belastingdienst/prive/inkomstenbelasting/heffingskortingen_boxen_tarieven/boxen_en_tarieven/box_1/box_1",
      },
    ],
  },
  {
    id: "salaris-2026",
    slug: "salaris-2026-berekenen",
    url: "/salaris-2026-berekenen/",
    title: "Salaris 2026 berekenen",
    shortTitle: "Salaris 2026",
    description: "Bereken je salaris in 2026. Zie direct je bruto-netto loon per maand en jaar. Gebaseerd op de Belastingdienst tarieven.",
    shortDescription: "Bereken je salaris voor 2026.",
    category: "Inkomen",
    iconKey: "money",
    keywords: ["salaris 2026", "salaris berekenen", "bruto netto salaris", "loon 2026"],
    intents: ["salaris berekenen", "salaris 2026", "bruto netto salaris"],
    related: ["bruto-netto", "vakantiegeld", "hypotheek"],
    difficulty: "beginner",
    country: "NL",
    language: "nl",
    status: "deprecated",
    year: 2026,
    featured: false,
    popular: true,
    isNew: true,
    badge: "Nieuw",
    lastUpdated: "2026-07-27",
    seo: {
      title: "Salaris 2026 berekenen | Bruto netto salaris | Calculatieloket.nl",
      description: "Bereken je salaris in 2026. Zie direct je bruto-netto loon per maand en jaar. Gebaseerd op de Belastingdienst tarieven.",
    },
    officialSources: [
      {
        label: "Officiële bron",
        title: "Belastingdienst — Box 1 tarieven 2026",
        description: "Actuele tarieven voor de inkomstenbelasting.",
        href: "https://www.belastingdienst.nl/wps/wcm/connect/bldcontentnl/belastingdienst/prive/inkomstenbelasting/heffingskortingen_boxen_tarieven/boxen_en_tarieven/box_1/box_1",
      },
    ],
  },
  {
    id: "bruto-netto-berekenen",
    slug: "bruto-netto-berekenen-2026",
    url: "/bruto-netto-berekenen-2026/",
    title: "Bruto netto berekenen 2026",
    shortTitle: "Bruto netto 2026",
    description: "Reken bruto om naar netto in 2026. Bereken je salaris per maand of jaar met de Belastingdienst tarieven.",
    shortDescription: "Reken bruto om naar netto in 2026.",
    category: "Inkomen",
    iconKey: "euro",
    keywords: ["bruto netto berekenen", "bruto naar netto", "salaris berekenen 2026", "loon"],
    intents: ["bruto netto berekenen", "bruto naar netto", "salaris omrekenen"],
    related: ["bruto-netto", "vakantiegeld"],
    difficulty: "beginner",
    country: "NL",
    language: "nl",
    status: "deprecated",
    year: 2026,
    featured: false,
    popular: true,
    isNew: true,
    badge: "Nieuw",
    lastUpdated: "2026-07-27",
    seo: {
      title: "Bruto netto berekenen 2026 | Salaris omrekenen | Calculatieloket.nl",
      description: "Reken bruto om naar netto in 2026. Bereken je salaris per maand of jaar met de Belastingdienst tarieven.",
    },
    officialSources: [
      {
        label: "Officiële bron",
        title: "Belastingdienst — Box 1 tarieven 2026",
        description: "Actuele tarieven voor de inkomstenbelasting.",
        href: "https://www.belastingdienst.nl/wps/wcm/connect/bldcontentnl/belastingdienst/prive/inkomstenbelasting/heffingskortingen_boxen_tarieven/boxen_en_tarieven/box_1/box_1",
      },
    ],
  },
  {
    id: "loonheffing",
    slug: "loonheffing-berekenen-2026",
    url: "/loonheffing-berekenen-2026/",
    title: "Loonheffing berekenen 2026",
    shortTitle: "Loonheffing 2026",
    description: "Bereken de loonheffing in 2026. Zie hoeveel belasting je ongeveer betaalt over je salaris.",
    shortDescription: "Bereken de loonheffing over je salaris in 2026.",
    category: "Inkomen",
    iconKey: "percent",
    keywords: ["loonheffing", "loonbelasting", "belasting salaris", "loonheffing 2026"],
    intents: ["loonheffing berekenen", "hoeveel belasting", "loonheffingskorting"],
    related: ["bruto-netto", "toeslagen"],
    difficulty: "intermediate",
    country: "NL",
    language: "nl",
    status: "active",
    year: 2026,
    featured: false,
    popular: false,
    isNew: true,
    badge: "Nieuw",
    lastUpdated: "2026-07-27",
    seo: {
      title: "Loonheffing berekenen 2026 | Loonbelasting indicatie | Calculatieloket.nl",
      description: "Bereken de loonheffing in 2026. Zie hoeveel belasting je ongeveer betaalt over je salaris. Gebaseerd op Belastingdienst tarieven.",
    },
    officialSources: [
      {
        label: "Officiële bron",
        title: "Belastingdienst — Box 1 tarieven 2026",
        description: "Actuele tarieven voor de inkomstenbelasting.",
        href: "https://www.belastingdienst.nl/wps/wcm/connect/bldcontentnl/belastingdienst/prive/inkomstenbelasting/heffingskortingen_boxen_tarieven/boxen_en_tarieven/box_1/box_1",
      },
      {
        label: "Officiële bron",
        title: "Belastingdienst — Algemene heffingskorting 2026",
        description: "Maximale bedragen voor de algemene heffingskorting.",
        href: "https://www.belastingdienst.nl/wps/wcm/connect/bldcontentnl/belastingdienst/prive/inkomstenbelasting/heffingskortingen_boxen_tarieven/heffingskortingen/algemene_heffingskorting/tabel-algemene-heffingskorting-2026",
      },
      {
        label: "Officiële bron",
        title: "Belastingdienst — Arbeidskorting 2026",
        description: "De officiële opbouw en afbouw.",
        href: "https://www.belastingdienst.nl/wps/wcm/connect/bldcontentnl/belastingdienst/prive/inkomstenbelasting/heffingskortingen_boxen_tarieven/heffingskortingen/arbeidskorting/tabel-arbeidskorting-2026",
      },
    ],
  },
  {
    id: "zzp-uurtarief",
    slug: "zzp-uurtarief-berekenen",
    url: "/zzp-uurtarief-berekenen/",
    title: "ZZP uurtarief berekenen",
    shortTitle: "ZZP uurtarief",
    description: "Bereken je ZZP uurtarief voor 2026. Zie welk uurtarief je nodig hebt voor je gewenste netto inkomen.",
    shortDescription: "Bereken je ZZP uurtarief.",
    category: "Ondernemen",
    iconKey: "person",
    keywords: ["zzp uurtarief", "uurtarief berekenen", "zzp tarief", "freelance uurtarief"],
    intents: ["zzp uurtarief berekenen", "hoeveel uurtarief zzp", "freelance tarief"],
    related: ["zzp"],
    difficulty: "intermediate",
    country: "NL",
    language: "nl",
    status: "deprecated",
    year: 2026,
    featured: false,
    popular: true,
    isNew: true,
    badge: "Nieuw",
    lastUpdated: "2026-07-27",
    seo: {
      title: "ZZP uurtarief berekenen 2026 | Uurtarief calculator | Calculatieloket.nl",
      description: "Bereken je ZZP uurtarief voor 2026. Zie welk uurtarief je nodig hebt voor je gewenste netto inkomen. Een indicatie.",
    },
    officialSources: [
      {
        label: "Officiële bron",
        title: "Belastingdienst — ZZP en inkomstenbelasting",
        description: "Informatie over belasting voor ZZP'ers.",
        href: "https://www.belastingdienst.nl/zzp",
      },
    ],
  },
  {
    id: "zzp-omzet",
    slug: "zzp-omzet-berekenen",
    url: "/zzp-omzet-berekenen/",
    title: "ZZP omzet berekenen",
    shortTitle: "ZZP omzet",
    description: "Bereken je ZZP omzet voor 2026. Zie hoeveel omzet je nodig hebt voor je gewenste inkomen.",
    shortDescription: "Bereken je benodigde ZZP omzet.",
    category: "Ondernemen",
    iconKey: "person",
    keywords: ["zzp omzet", "omzet berekenen", "zzp omzet 2026", "ondernemers omzet"],
    intents: ["zzp omzet berekenen", "hoeveel omzet zzp", "omzet target"],
    related: ["zzp"],
    difficulty: "intermediate",
    country: "NL",
    language: "nl",
    status: "deprecated",
    year: 2026,
    featured: false,
    popular: false,
    isNew: true,
    badge: "Nieuw",
    lastUpdated: "2026-07-27",
    seo: {
      title: "ZZP omzet berekenen 2026 | Omzet en winst | Calculatieloket.nl",
      description: "Bereken je ZZP omzet voor 2026. Zie hoeveel omzet je nodig hebt voor je gewenste inkomen. Een indicatie.",
    },
    officialSources: [
      {
        label: "Officiële bron",
        title: "Belastingdienst — ZZP en inkomstenbelasting",
        description: "Informatie over belasting voor ZZP'ers.",
        href: "https://www.belastingdienst.nl/zzp",
      },
    ],
  },
  {
    id: "zzp-inkomen",
    slug: "zzp-inkomen-berekenen",
    url: "/zzp-inkomen-berekenen/",
    title: "ZZP inkomen berekenen",
    shortTitle: "ZZP inkomen",
    description: "Bereken je netto ZZP inkomen in 2026. Zie hoeveel je overhoudt na kosten en belasting.",
    shortDescription: "Bereken je netto ZZP inkomen.",
    category: "Ondernemen",
    iconKey: "person",
    keywords: ["zzp inkomen", "netto zzp", "zzp inkomen 2026", "ondernemer inkomen"],
    intents: ["zzp inkomen berekenen", "netto zzp inkomen", "hoeveel verdien ik zzp"],
    related: ["zzp"],
    difficulty: "intermediate",
    country: "NL",
    language: "nl",
    status: "deprecated",
    year: 2026,
    featured: false,
    popular: true,
    isNew: true,
    badge: "Nieuw",
    lastUpdated: "2026-07-27",
    seo: {
      title: "ZZP inkomen berekenen 2026 | Netto ZZP inkomen | Calculatieloket.nl",
      description: "Bereken je netto ZZP inkomen in 2026. Zie hoeveel je overhoudt na kosten en belasting. Een indicatie.",
    },
    officialSources: [
      {
        label: "Officiële bron",
        title: "Belastingdienst — ZZP en inkomstenbelasting",
        description: "Informatie over belasting voor ZZP'ers.",
        href: "https://www.belastingdienst.nl/zzp",
      },
    ],
  },
  {
    id: "zzp-kosten",
    slug: "zzp-kosten-berekenen",
    url: "/zzp-kosten-berekenen/",
    title: "ZZP kosten berekenen",
    shortTitle: "ZZP kosten",
    description: "Bereken je ZZP kosten voor 2026. Zie welke zakelijke kosten je hebt en hoe ze je uurtarief beïnvloeden.",
    shortDescription: "Bereken je ZZP kosten.",
    category: "Ondernemen",
    iconKey: "person",
    keywords: ["zzp kosten", "zakelijke kosten", "zzp kosten 2026", "ondernemer kosten"],
    intents: ["zzp kosten berekenen", "zakelijke kosten zzp", "kosten ondernemer"],
    related: ["zzp"],
    difficulty: "beginner",
    country: "NL",
    language: "nl",
    status: "deprecated",
    year: 2026,
    featured: false,
    popular: false,
    isNew: true,
    badge: "Nieuw",
    lastUpdated: "2026-07-27",
    seo: {
      title: "ZZP kosten berekenen 2026 | Zakelijke kosten | Calculatieloket.nl",
      description: "Bereken je ZZP kosten voor 2026. Zie welke zakelijke kosten je hebt en hoe ze je uurtarief beïnvloeden. Een indicatie.",
    },
    officialSources: [
      {
        label: "Officiële bron",
        title: "Belastingdienst — ZZP en aftrekposten",
        description: "Informatie over aftrekbare kosten voor ZZP'ers.",
        href: "https://www.belastingdienst.nl/zzp",
      },
    ],
  },
  {
    id: "huurtoeslag",
    slug: "huurtoeslag-berekenen",
    url: "/huurtoeslag-berekenen/",
    title: "Huurtoeslag berekenen",
    shortTitle: "Huurtoeslag",
    description: "Bereken je huurtoeslag in 2026. Zie of je mogelijk recht hebt op huurtoeslag.",
    shortDescription: "Bereken je huurtoeslag.",
    category: "Toeslagen",
    iconKey: "house",
    keywords: ["huurtoeslag", "huurtoeslag berekenen", "huur toeslag", "toeslag huur"],
    intents: ["huurtoeslag berekenen", "mogelijk in aanmerking voor huurtoeslag", "huurtoeslag 2026"],
    related: ["toeslagen", "toeslagen-2026"],
    difficulty: "beginner",
    country: "NL",
    language: "nl",
    status: "deprecated",
    year: 2026,
    featured: false,
    popular: true,
    isNew: true,
    badge: "Nieuw",
    lastUpdated: "2026-07-27",
    seo: {
      title: "Huurtoeslag berekenen 2026 | Indicatie huurtoeslag | Calculatieloket.nl",
      description: "Bereken je huurtoeslag in 2026. Zie of je mogelijk recht hebt op huurtoeslag. Een indicatie op basis van huur en inkomen.",
    },
    officialSources: [
      {
        label: "Officiële bron",
        title: "Belastingdienst — Huurtoeslag",
        description: "Voorwaarden en bedragen voor huurtoeslag.",
        href: "https://www.belastingdienst.nl/wps/wcm/connect/nl/huurtoeslag/huurtoeslag",
      },
    ],
  },
  {
    id: "zorgtoeslag",
    slug: "zorgtoeslag-berekenen",
    url: "/zorgtoeslag-berekenen/",
    title: "Zorgtoeslag berekenen",
    shortTitle: "Zorgtoeslag",
    description: "Bereken je zorgtoeslag in 2026. Zie of je mogelijk recht hebt op zorgtoeslag.",
    shortDescription: "Bereken je zorgtoeslag.",
    category: "Toeslagen",
    iconKey: "heart",
    keywords: ["zorgtoeslag", "zorgtoeslag berekenen", "zorg toeslag", "toeslag zorg"],
    intents: ["zorgtoeslag berekenen", "mogelijk in aanmerking voor zorgtoeslag", "zorgtoeslag 2026"],
    related: ["toeslagen", "toeslagen-2026"],
    difficulty: "beginner",
    country: "NL",
    language: "nl",
    status: "deprecated",
    year: 2026,
    featured: false,
    popular: true,
    isNew: true,
    badge: "Nieuw",
    lastUpdated: "2026-07-27",
    seo: {
      title: "Zorgtoeslag berekenen 2026 | Indicatie zorgtoeslag | Calculatieloket.nl",
      description: "Bereken je zorgtoeslag in 2026. Zie of je mogelijk recht hebt op zorgtoeslag. Een indicatie op basis van inkomen en vermogen.",
    },
    officialSources: [
      {
        label: "Officiële bron",
        title: "Belastingdienst — Zorgtoeslag",
        description: "Voorwaarden en bedragen voor zorgtoeslag.",
        href: "https://www.belastingdienst.nl/wps/wcm/connect/nl/zorgtoeslag/zorgtoeslag",
      },
    ],
  },
  {
    id: "kindgebonden-budget",
    slug: "kindgebonden-budget-berekenen",
    url: "/kindgebonden-budget-berekenen/",
    title: "Kindgebonden budget 2026",
    shortTitle: "Kindgebonden budget",
    description: "Lees welke gegevens meetellen voor kindgebonden budget en open de officiële proefberekening van Dienst Toeslagen.",
    shortDescription: "Voorwaarden en officiële proefberekening.",
    category: "Toeslagen",
    iconKey: "users",
    keywords: ["kindgebonden budget", "kinderbudget", "toeslag kinderen", "kgb"],
    intents: ["kindgebonden budget berekenen", "toeslag kinderen", "kindgebonden budget 2026"],
    related: ["toeslagen", "bruto-netto"],
    difficulty: "beginner",
    country: "NL",
    language: "nl",
    status: "active",
    year: 2026,
    featured: false,
    popular: false,
    isNew: true,
    badge: "Nieuw",
    lastUpdated: "2026-09-24",
    seo: {
      title: "Kindgebonden budget 2026 | Voorwaarden en proefberekening",
      description: "Lees welke gegevens meetellen voor kindgebonden budget in 2026 en open de officiële proefberekening van Dienst Toeslagen.",
    },
    officialSources: [
      {
        label: "Officiële bron",
        title: "Belastingdienst — Kindgebonden budget",
        description: "Voorwaarden en bedragen voor kindgebonden budget.",
        href: "https://www.belastingdienst.nl/wps/wcm/connect/nl/kindgebonden-budget/",
      },
    ],
  },
  {
    id: "toeslagen-2026",
    slug: "toeslagen-2026",
    url: "/toeslagen-2026/",
    title: "Toeslagen 2026",
    shortTitle: "Toeslagen 2026",
    description: "Overzicht van toeslagen in 2026: huurtoeslag, zorgtoeslag, kindgebonden budget. Bereken een indicatie.",
    shortDescription: "Overzicht toeslagen in 2026.",
    category: "Toeslagen",
    iconKey: "money",
    keywords: ["toeslagen 2026", "toeslagen overzicht", "huurtoeslag", "zorgtoeslag", "kindgebonden budget"],
    intents: ["toeslagen 2026", "overzicht toeslagen", "alle toeslagen"],
    related: ["toeslagen", "huurtoeslag", "zorgtoeslag", "kindgebonden-budget"],
    difficulty: "beginner",
    country: "NL",
    language: "nl",
    status: "deprecated",
    year: 2026,
    featured: false,
    popular: false,
    isNew: true,
    badge: "Nieuw",
    lastUpdated: "2026-07-27",
    seo: {
      title: "Toeslagen 2026 | Alle toeslagen op een rij | Calculatieloket.nl",
      description: "Overzicht van toeslagen in 2026: huurtoeslag, zorgtoeslag, kindgebonden budget. Bereken een indicatie en bekijk de voorwaarden.",
    },
    officialSources: [
      {
        label: "Officiële bron",
        title: "Belastingdienst — Toeslagen",
        description: "Overzicht en voorwaarden van alle toeslagen.",
        href: "https://www.belastingdienst.nl/toeslagen",
      },
    ],
  },
  {
    id: "maximale-hypotheek",
    slug: "maximale-hypotheek-berekenen",
    url: "/maximale-hypotheek-berekenen/",
    title: "Maximale hypotheek berekenen",
    shortTitle: "Maximale hypotheek",
    description: "Bereken je maximale hypotheek in 2026. Een indicatie op basis van je inkomen.",
    shortDescription: "Bereken je maximale hypotheek.",
    category: "Wonen",
    iconKey: "house",
    keywords: ["maximale hypotheek", "hoeveel hypotheek", "hypotheek berekenen", "lenen woning"],
    intents: ["maximale hypotheek berekenen", "hoeveel kan ik lenen", "hypotheek indicatie"],
    related: ["hypotheek"],
    difficulty: "beginner",
    country: "NL",
    language: "nl",
    status: "deprecated",
    year: 2026,
    featured: false,
    popular: true,
    isNew: true,
    badge: "Nieuw",
    lastUpdated: "2026-07-27",
    seo: {
      title: "Maximale hypotheek berekenen 2026 | Indicatie | Calculatieloket.nl",
      description: "Bereken je maximale hypotheek in 2026. Een indicatie op basis van je inkomen. Voor een definitief advies raadpleeg je een hypotheekadviseur.",
    },
    officialSources: [
      {
        label: "Officiële bron",
        title: "AFM — Hypotheekregels",
        description: "Informatie over verantwoord lenen.",
        href: "https://www.afm.nl/nl-nl/consumenten/themas/hypotheken/hypotheek-betalen",
      },
    ],
  },
  {
    id: "hypotheek-maandlasten",
    slug: "hypotheek-maandlasten-berekenen",
    url: "/hypotheek-maandlasten-berekenen/",
    title: "Hypotheek maandlasten berekenen",
    shortTitle: "Hypotheek maandlasten",
    description: "Bereken je hypotheek maandlasten in 2026. Een indicatie van aflossing en rente.",
    shortDescription: "Bereken je hypotheek maandlasten.",
    category: "Wonen",
    iconKey: "house",
    keywords: ["hypotheek maandlasten", "maandlasten hypotheek", "hypotheek lasten", "maandlasten woning"],
    intents: ["hypotheek maandlasten berekenen", "maandlasten hypotheek", "hoeveel betaal ik per maand hypotheek"],
    related: ["hypotheek"],
    difficulty: "beginner",
    country: "NL",
    language: "nl",
    status: "deprecated",
    year: 2026,
    featured: false,
    popular: true,
    isNew: true,
    badge: "Nieuw",
    lastUpdated: "2026-07-27",
    seo: {
      title: "Hypotheek maandlasten berekenen 2026 | Indicatie | Calculatieloket.nl",
      description: "Bereken je hypotheek maandlasten in 2026. Een indicatie van aflossing en rente. Voor advies raadpleeg je een hypotheekadviseur.",
    },
    officialSources: [
      {
        label: "Officiële bron",
        title: "AFM — Hypotheekregels",
        description: "Informatie over verantwoord lenen.",
        href: "https://www.afm.nl/nl-nl/consumenten/themas/hypotheken/hypotheek-betalen",
      },
    ],
  },
  {
    id: "hypotheek-rente",
    slug: "hypotheek-rente-berekenen",
    url: "/hypotheek-rente-berekenen/",
    title: "Hypotheek rente berekenen",
    shortTitle: "Hypotheek rente",
    description: "Bereken de rente op je hypotheek in 2026. Een indicatie van maandlasten en totale rente.",
    shortDescription: "Bereken de rente op je hypotheek.",
    category: "Wonen",
    iconKey: "percent",
    keywords: ["hypotheek rente", "rente hypotheek", "hypotheekrente", "rente berekenen"],
    intents: ["hypotheek rente berekenen", "hoeveel rente betaal ik", "hypotheekrente 2026"],
    related: ["hypotheek"],
    difficulty: "beginner",
    country: "NL",
    language: "nl",
    status: "deprecated",
    year: 2026,
    featured: false,
    popular: false,
    isNew: true,
    badge: "Nieuw",
    lastUpdated: "2026-07-27",
    seo: {
      title: "Hypotheek rente berekenen 2026 | Rente op hypotheek | Calculatieloket.nl",
      description: "Bereken de rente op je hypotheek in 2026. Een indicatie van maandlasten en totale rente. Voor advies raadpleeg je een hypotheekadviseur.",
    },
    officialSources: [
      {
        label: "Officiële bron",
        title: "AFM — Hypotheekregels",
        description: "Informatie over verantwoord lenen.",
        href: "https://www.afm.nl/nl-nl/consumenten/themas/hypotheken/hypotheek-betalen",
      },
    ],
  },
  {
    id: "hypotheek-2026",
    slug: "hypotheek-2026",
    url: "/hypotheek-2026/",
    title: "Hypotheek 2026",
    shortTitle: "Hypotheek 2026",
    description: "Alles over hypotheek in 2026: regels, rente, maximale hypotheek en maandlasten.",
    shortDescription: "Overzicht hypotheek in 2026.",
    category: "Wonen",
    iconKey: "house",
    keywords: ["hypotheek 2026", "hypotheek regels 2026", "hypotheek rente 2026", "woninglening 2026"],
    intents: ["hypotheek 2026", "regels hypotheek 2026", "hypotheek rente 2026"],
    related: ["hypotheek"],
    difficulty: "beginner",
    country: "NL",
    language: "nl",
    status: "deprecated",
    year: 2026,
    featured: false,
    popular: false,
    isNew: true,
    badge: "Nieuw",
    lastUpdated: "2026-07-27",
    seo: {
      title: "Hypotheek 2026 | Berekenen, rente en regels | Calculatieloket.nl",
      description: "Alles over hypotheek in 2026: regels, rente, maximale hypotheek en maandlasten. Een indicatie. Voor advies raadpleeg je een hypotheekadviseur.",
    },
    officialSources: [
      {
        label: "Officiële bron",
        title: "AFM — Hypotheekregels",
        description: "Informatie over verantwoord lenen.",
        href: "https://www.afm.nl/nl-nl/consumenten/themas/hypotheken/hypotheek-betalen",
      },
    ],
  },
];

// ============================================================================
// Helpers
// ============================================================================

export function getActiveCalculators(): CalculatorDefinition[] {
  return calculators.filter((c) => c.status === "active");
}

export function getCalculatorById(id: string): CalculatorDefinition | undefined {
  return calculators.find((c) => c.id === id);
}

export function getCalculatorBySlug(slug: string): CalculatorDefinition | undefined {
  return calculators.find((c) => c.slug === slug);
}

export function getCalculatorByUrl(url: string): CalculatorDefinition | undefined {
  return calculators.find((c) => c.url === url);
}

export function getCategoryById(id: string): CalculatorCategory | undefined {
  return calculatorCategories.find((c) => c.id === id);
}

export function getCategories(): (CalculatorCategory & { icon: string })[] {
  return calculatorCategories.map((category) => ({
    ...category,
    icon: icons[category.iconKey] ?? icons.calc,
  }));
}

export function getCategoryList(): CategoryListItem[] {
  return calculatorCategories
    .filter((c) => c.hasPage)
    .map(({ id, label, href }) => ({ id, label, href }));
}

export function getHomeCategories(): HomeCategoryItem[] {
  return calculatorCategories
    .filter((c) => c.showOnHome)
    .map((category) => ({
      id: category.id,
      label: category.label,
      href: category.href,
      icon: icons[category.iconKey] ?? icons.calc,
    }));
}

export function getCalculatorsByCategory(categoryId: string): CalculatorDefinition[] {
  return getActiveCalculators().filter(
    (c) => c.category === categoryId || c.secondaryCategories?.includes(categoryId),
  );
}

export function getFeaturedCalculators(): CalculatorDefinition[] {
  return getActiveCalculators().filter((c) => c.featured);
}

export function getPopularCalculators(): CalculatorDefinition[] {
  return getActiveCalculators().filter((c) => c.popular);
}

export function getNewCalculators(): CalculatorDefinition[] {
  return getActiveCalculators().filter((c) => c.isNew);
}

const FEATURED_CARD_ORDER = [
  "bruto-netto",
  "btw",
  "hypotheek",
  "toeslagen",
  "zzp",
  "auto-importkosten",
];

export function getFeaturedCards(): FeaturedCardItem[] {
  const featured = getActiveCalculators().filter((c) => c.featured);
  return FEATURED_CARD_ORDER.map((id) => featured.find((c) => c.id === id))
    .filter((c): c is CalculatorDefinition => c !== undefined)
    .map((c) => ({
      id: c.id,
      title: c.shortTitle,
      href: c.url,
      keywords: c.keywords.join(" "),
      icon: icons[c.iconKey] ?? icons.calc,
      accent: getCategoryById(c.category)?.accent ?? "#2563eb",
      question: c.question ?? "",
    }));
}

const QUICK_LINK_ORDER = [
  "bruto-netto",
  "btw",
  "hypotheek",
  "toeslagen",
  "zzp",
  "auto-importkosten",
];

export function getQuickLinks(): QuickLinkItem[] {
  return QUICK_LINK_ORDER.map((id) => getCalculatorById(id))
    .filter((c): c is CalculatorDefinition => c !== undefined && c.quickLinkLabel)
    .map((c) => ({
      label: c.quickLinkLabel!,
      href: c.url,
    }));
}

function getCategoryAccent(calculator: CalculatorDefinition): string {
  return getCategoryById(calculator.category)?.accent ?? "#2563eb";
}

function getBadge(calculator: CalculatorDefinition): string | undefined {
  return calculator.badge ?? (calculator.isNew ? "Nieuw" : calculator.popular ? "Populair" : undefined);
}

export function toCategoryGridItem(calculator: CalculatorDefinition): CalculatorGridItem {
  return {
    title: calculator.title,
    href: calculator.url,
    description: calculator.shortDescription,
    badge: getBadge(calculator),
    icon: icons[calculator.iconKey] ?? icons.calc,
    accent: getCategoryAccent(calculator),
  };
}

export function getCalculatorGroupsForHub(): CalculatorHubGroup[] {
  return getCategoryList().map((category) => ({
    category: category.label,
    accent: getCategoryById(category.id)?.accent ?? "#2563eb",
    items: getCalculatorsByCategory(category.id).map(toCategoryGridItem),
  }));
}

export function getSearchIndex(): SearchItem[] {
  return getActiveCalculators().map((calculator) => ({
    title: calculator.title,
    url: calculator.url,
    keywords: calculator.keywords,
    category: calculator.category,
    description: calculator.shortDescription,
    intents: calculator.intents,
    icon: calculator.iconKey,
  }));
}

export function getSearchIcons(): Record<string, string> {
  const map: Record<string, string> = {};
  for (const calculator of getActiveCalculators()) {
    map[calculator.iconKey] = icons[calculator.iconKey] ?? icons.calc;
  }
  return map;
}

export function getRecommendationIcon(id: string, title: string): string {
  const calc = getCalculatorById(id);
  if (calc) return icons[calc.iconKey] ?? icons.calc;
  const key = `${id} ${title}`.toLowerCase();
  if (key.includes("vakantiegeld") || key.includes("vakantie")) return icons.sun;
  if (key.includes("hypotheek") || key.includes("wonen") || key.includes("huis")) return icons.house;
  if (key.includes("salaris") || key.includes("netto") || key.includes("bruto") || key.includes("loon")) return icons.money;
  if (key.includes("zzp") || key.includes("ondernemen") || key.includes("bedrijf") || key.includes("zzp'er")) return icons.person;
  if (key.includes("auto") || key.includes("import") || key.includes("car") || key.includes("voertuig")) return icons.car;
  if (key.includes("btw") || key.includes("tarief") || key.includes("percent") || key.includes("percentage")) return icons.percent;
  if (key.includes("toeslagen") || key.includes("zorgtoeslag") || key.includes("huurtoeslag")) return icons.house;
  return icons.calc;
}

export function recommendationFromRegistry(
  calculatorId: string,
  overrides: {
    id?: string;
    title?: string;
    description?: string;
    url?: string;
    priority: number;
    reason: string;
  },
): Recommendation {
  const calc = getCalculatorById(calculatorId);
  if (!calc) {
    throw new Error(`Calculator "${calculatorId}" not found in registry.`);
  }
  return {
    id: overrides.id ?? calc.id,
    title: overrides.title ?? calc.recommendationTitle ?? calc.shortTitle ?? calc.title,
    description: overrides.description ?? calc.description,
    url: overrides.url ?? calc.url,
    priority: overrides.priority,
    reason: overrides.reason,
  };
}
