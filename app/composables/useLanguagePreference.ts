// The language a visitor would rather read: the one they picked last, or else
// the first of their browser's languages the site has.
//
// A pick is kept in one first-party cookie, `locale`, written only when the
// visitor clicks a language. Opening a link in another language changes
// nothing, so a shared link never overrides a choice. The browser's languages
// are read on each visit and never stored.
import type { Locale } from "vue-i18n";

export const LOCALE_COOKIE = "locale";

export function useLanguagePreference() {
  const { locales } = useI18n();
  const cookie = useCookie<string | null>(LOCALE_COOKIE, {
    path: "/",
    maxAge: 60 * 60 * 24 * 365,
    sameSite: "lax",
    secure: true,
  });

  // Stays empty on the server and while the page hydrates: a static page
  // can't know who will read it. It is shared, so a pick in the footer
  // reaches the header, which stays mounted as the page changes.
  const preferred = useState<Locale | undefined>("preferred-locale", () => undefined);

  const known = (code: string | null | undefined): code is Locale =>
    locales.value.some((locale) => locale.code === code);

  onMounted(() => {
    if (preferred.value) return;
    const chosen = cookie.value;
    const detected = matchLanguage(
      navigator.languages ?? [navigator.language],
      locales.value.map((locale) => ({ code: locale.code, language: locale.language ?? locale.code })),
    );
    if (known(chosen)) preferred.value = chosen;
    else if (known(detected)) preferred.value = detected;
  });

  function remember(code: string) {
    if (!known(code)) return;
    cookie.value = code;
    preferred.value = code;
  }

  return { preferred, remember };
}
