import { useLanguage } from "../../i18n/LanguageContext.ts";
import RoundToggle from "../RoundToggle/RoundToggle.tsx";

export default function LanguageToggle() {
  const { lang, setLang, t } = useLanguage();
  const other = lang === "sv" ? "en" : "sv";

  return (
    <RoundToggle
      label={t.switchLanguage}
      onClick={() => setLang(other)}
      contentKey={other}
    >
      {other.toUpperCase()}
    </RoundToggle>
  );
}
