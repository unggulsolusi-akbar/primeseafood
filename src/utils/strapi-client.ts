import { strapi, type StrapiClient } from "@strapi/client";

const strapiClient = strapi({
  baseURL: process.env.STRAPI_BASE_URL!,
  auth: process.env.STRAPI_API_TOKEN!,
});

const strapiLib = async <T>(
  _key: string,
  callback: (client: StrapiClient) => Promise<T>,
) => {
  return callback(strapiClient);
};

const isImageFile = (filePath: string): boolean => {
  // daftar ekstensi gambar umum
  const imageExtensions = [
    "jpg",
    "jpeg",
    "png",
    "gif",
    "webp",
    "bmp",
    "tiff",
    "svg",
  ];

  // ambil ekstensi dari path
  const extMatch = filePath.match(/\.([a-z0-9]+)$/i);
  if (!extMatch) return false;

  const ext = extMatch[1]?.toLowerCase() || "";

  return imageExtensions.includes(ext);
};

export const strapiMakeUrl = (str: string) => {
  if (!str) return "";
  
  const isImage = isImageFile(str);
  const url = new URL(str);
  const replacer = new URL(process.env.WEB_BASE_URL!);

  if (isImage) {
    replacer.pathname = `/images${url.pathname}`;

    return replacer;
  }

  return url;
};

export default Object.assign(strapiLib, {
  connect: () => Promise.resolve(),
});
