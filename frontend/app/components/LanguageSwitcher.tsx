'use client';

import { useT, type Locale } from '@/lib/i18n';

const localeLabels: Record<Locale, string> = {
  en: '🇺🇸 EN',
  es: '🇪🇸 ES',
};

export default function LanguageSwitcher() {
  const { locale, setLocale } = useT();

  const toggle = () => setLocale(locale === 'en' ? 'es' : 'en');

  return (
    <button
      onClick={toggle}
      className="lang-switcher"
      aria-label="Switch language"
      title={locale === 'en' ? 'Cambiar a Español' : 'Switch to English'}
    >
      {localeLabels[locale === 'en' ? 'es' : 'en']}
    </button>
  );
}
