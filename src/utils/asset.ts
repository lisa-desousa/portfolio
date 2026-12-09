// files in public/, prefixed with the base path the site is deployed under
export const asset = (file: string) => `${import.meta.env.BASE_URL}${file}`;
