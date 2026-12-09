import type { Language } from "../types/TranslationsType";
import { asset } from "../utils/asset.ts";

export const cvFiles: Record<Language, string> = {
  sv: asset("cv_sv.pdf"),
  en: asset("cv_en.pdf"),
};

export const cvDownloadName = "Lisa_de_Sousa_Mestre_CV.pdf";
