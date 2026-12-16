import { useTranslation } from "react-i18next";

const languages = [
    { code: 'fi', label: 'Suomi' },
    { code: 'sv', label: 'Svenska' },
    { code: 'en', label: 'English' }
] as const;

export default function LanguageSelector() {
    const { i18n, t } = useTranslation();

    return (
        <select
            className='language-select'
            aria-label={ t('language.label') }
            value={i18n.resolvedLanguage}
            onChange={(e) => void i18n.changeLanguage(e.target.value)}
        >
            {languages.map((l) => (
                <option key={l.code} value={l.code}>
                    {l.label}
                </option>
            ))}

        </select>
    );
}