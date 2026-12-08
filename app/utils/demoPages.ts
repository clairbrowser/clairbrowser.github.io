// The two Wikipedia articles the window on the home page's stage shows, as
// en.wikipedia.org serves them (read 2026-12-08). They are a web page's
// content, shown inside the picture of a browser, and not the site's own copy:
// they stay in English in every language, as the address in the URL field
// does, and so they are here and not in i18n/locales.
//
// In a paragraph, **…** is bold, _…_ is italic, and […] is a link.
//
// Wikipedia's text is licensed CC BY-SA 4.0. The photographs are copies from
// Wikimedia Commons, in app/assets/images/demo/:
// - cat-siamese.webp: "Siam lilacpoint.jpg", Karin Langner-Bahmann, CC BY-SA 3.0
// - cat-grey.webp: "Sheba1.JPG", Dovenetel, public domain
// - rabbit.webp: "Oryctolagus cuniculus Rcdo.jpg", JM Ligero Loarte, CC BY 3.0
import catGrey from "~/assets/images/demo/cat-grey.webp";
import catSiamese from "~/assets/images/demo/cat-siamese.webp";
import rabbit from "~/assets/images/demo/rabbit.webp";

export interface DemoArticle {
  title: string;
  languages: string;
  notes: string[];
  range: string;
  age?: string;
  photos: { src: string; width: number; height: number }[];
  caption?: string;
  paragraphs: string[];
}

export const demoArticles: Record<"cat" | "rabbit", DemoArticle> = {
  cat: {
    title: "Cat",
    languages: "278 languages",
    notes: [
      "This article is about the species commonly kept as a pet. For the cat family, see [Felidae]. For other uses, see [Cat (disambiguation)].",
      '"Cats" redirects here. For other uses, see [Cats (disambiguation)].',
    ],
    range: "Temporal range: 0.0095–0 [Ma]",
    age: "[Holocene] to present (9,500 years ago)",
    photos: [
      { src: catSiamese, width: 320, height: 326 },
      { src: catGrey, width: 240, height: 360 },
    ],
    paragraphs: [
      "The **cat** (_**Felis catus**_), also called **domestic cat** and **house cat**, is the only [domesticated] member of the [Felidae]. It is an [obligate carnivore] and adept at killing small prey species such as [mice] and [rats] with its retractable [claws]. It has a strong, flexible body, quick [reflexes], and sharp teeth. Its [night vision] and [sense of smell] are well developed. It is a [social species], but a solitary hunter and a [crepuscular] predator. [Cat communication] includes [meowing], [purring], trilling, [hissing], [growling], [grunting], [body language], and [scent marking]. It can hear sounds too faint or too high in [frequency] for human ears, such as those made by [small mammals]. It secretes and perceives [pheromones]. [Cat intelligence] is evident in its ability to adapt, learn through observation, and solve problems.",
      "Advances in [archaeology] and [genetics] have shown that the [domestication of the cat] started in the [Near East] around 7500 BCE. Today, the domestic cat occurs across the globe and is valued by humans for companionship and its ability to kill [vermin]. It is commonly kept as a [pet], [working cat], and [pedigreed cat] shown at [cat fancy] events.",
    ],
  },
  rabbit: {
    title: "Rabbit",
    languages: "136 languages",
    notes: ['"Bunny" redirects here. For other uses, see [Bunny (disambiguation)] and [Rabbit (disambiguation)].'],
    range: "Temporal range: Late [Eocene] – [Holocene], 55–0 [Ma]",
    photos: [{ src: rabbit, width: 460, height: 569 }],
    caption: "[European rabbit] (_Oryctolagus cuniculus_)",
    paragraphs: [
      "**Rabbits**, or **bunnies**, are small [mammals] in the [family] [Leporidae] (which also includes the [hares]), which is in the [order] [Lagomorpha] (which also includes [pikas]). They are familiar throughout the world as a small herbivore, a prey animal, a domesticated form of livestock, and a pet, having a widespread effect on [ecologies] and cultures. The most widespread rabbit [genera] are _[Oryctolagus]_ and _[Sylvilagus]_. The former, _Oryctolagus_, includes the [European rabbit], _Oryctolagus cuniculus_, which is the ancestor of the hundreds of [breeds] of [domestic rabbit] and has been introduced on every continent except [Antarctica]. The latter, _Sylvilagus_, includes over 13 wild rabbit species, among them the [cottontails] and [tapetis].",
      "Rabbits are a [paraphyletic] grouping, and do not constitute a [clade], as hares (belonging to the genus _Lepus_) are nested within the Leporidae clade and are not described as rabbits.",
    ],
  },
};

export interface DemoRun {
  text: string;
  bold: boolean;
  italic: boolean;
  link: boolean;
}

/** Splits a paragraph into runs of one style each. */
export function demoRuns(source: string): DemoRun[] {
  const runs: DemoRun[] = [];
  let bold = false;
  let italic = false;
  let link = false;
  let text = "";
  const flush = () => {
    if (text) runs.push({ text, bold, italic, link });
    text = "";
  };
  for (let index = 0; index < source.length; index += 1) {
    const character = source[index];
    if (character === "*" && source[index + 1] === "*") {
      flush();
      bold = !bold;
      index += 1;
    } else if (character === "_") {
      flush();
      italic = !italic;
    } else if (character === "[" || character === "]") {
      flush();
      link = character === "[";
    } else {
      text += character;
    }
  }
  flush();
  return runs;
}

// The geological time scale under an infobox's title, as Wikipedia colours it.
export const demoPeriods = [
  { name: "PreꞒ", color: "#f7d9a2", grow: 2.2 },
  { name: "Ꞓ", color: "#7fa056", grow: 1 },
  { name: "O", color: "#009270", grow: 0.8 },
  { name: "S", color: "#b3e1b6", grow: 0.5 },
  { name: "D", color: "#cb8c37", grow: 1 },
  { name: "C", color: "#67a599", grow: 1 },
  { name: "P", color: "#f04028", grow: 0.9 },
  { name: "T", color: "#812b92", grow: 0.9 },
  { name: "J", color: "#34b2c9", grow: 1 },
  { name: "K", color: "#7fc64e", grow: 1.4 },
  { name: "Pg", color: "#fd9a52", grow: 0.9 },
  { name: "N", color: "#ffe619", grow: 0.5 },
];
