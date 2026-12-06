import type { Language } from "../types/TranslationsType";

export const cvFiles: Record<Language, string> = {
  sv: `${import.meta.env.BASE_URL}cv_sv.pdf`,
  en: `${import.meta.env.BASE_URL}cv_en.pdf`,
};

export const cvDownloadName = "Lisa_de_Sousa_Mestre_CV.pdf";
