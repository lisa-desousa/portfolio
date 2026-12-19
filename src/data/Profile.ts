import type { Language } from "../types/TranslationsType";
import { asset } from "../utils/asset.ts";

export const fullName = "Lisa de Sousa Mestre";
export const handle = "lisa-desousa";

export const contactInfo = {
  email: "lisa.desousamestre@gmail.com",
  phone: "+46 70 414 66 02",
  linkedin: `https://www.linkedin.com/in/${handle}`,
  github: `https://www.github.com/${handle}`,
};

export const cvFiles: Record<Language, string> = {
  sv: asset("cv_sv.pdf"),
  en: asset("cv_en.pdf"),
};

export const cvDownloadName = `${fullName.replaceAll(" ", "_")}_CV.pdf`;
