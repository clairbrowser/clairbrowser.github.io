// Which of the site's languages a browser asks for. `tags` is the browser's
// list of languages, most preferred first (`navigator.languages`), and the
// first one the site has wins. It follows the rules of Clair's own interface
// (openspec/specs/localization in the clair repository):
//
// - a region the site lacks falls back to the language: fr-CA reads French;
// - Chinese goes by script: zh-Hans-TW reads Simplified, zh-Hant Traditional,
//   and only a tag without a script goes by region (zh-TW Traditional);
// - Portuguese is Brazilian only: pt-PT matches nothing.
//
// It stays self-contained, with no imports and nothing from outside its body,
// because modules/language-entry.ts copies its source into the page at /.
export function matchLanguage(
  tags: readonly string[],
  locales: readonly { code: string; language: string }[],
): string | undefined {
  const traditionalRegions = ["tw", "hk", "mo"];
  for (const tag of tags) {
    // Only the subtags before an extension or private-use part (-u-, -x-…)
    // name a script or a region.
    const all = tag.toLowerCase().replace(/_/g, "-").split("-");
    const singleton = all.findIndex((part, index) => index > 0 && part.length === 1);
    const parts = singleton === -1 ? all : all.slice(0, singleton);
    const base = parts[0];
    let wanted: string | undefined;
    if (base === "zh") {
      const script = parts.find((part) => part === "hans" || part === "hant");
      const traditional = script ? script === "hant" : parts.some((part) => traditionalRegions.includes(part));
      wanted = traditional ? "zh-hant" : "zh-hans";
    } else if (base === "pt") {
      wanted = parts.length === 1 || parts.includes("br") ? "pt-br" : undefined;
    } else {
      wanted = base;
    }
    const match = locales.find((locale) => locale.language.toLowerCase() === wanted);
    if (match) return match.code;
  }
  return undefined;
}
