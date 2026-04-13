import { strapi, type StrapiClient } from "@strapi/client";
import { createClient } from "redis";

const strapiClient = strapi({
  baseURL: process.env.STRAPI_BASE_URL!,
  auth: process.env.STRAPI_API_TOKEN!,
});

const redisClient = createClient({
  url: "redis://127.0.0.1:6379",
});

const strapiLib = async <T>(
  key: string,
  callback: (client: StrapiClient) => Promise<T>,
) => {
  const lowerKey = key.toLowerCase();
  const cached = await redisClient.get(lowerKey);

  if (!cached) {
    const value = await callback(strapiClient);

    await redisClient.set(lowerKey, JSON.stringify(value));

    return value;
  }

  callback(strapiClient)
    .then((data) => redisClient.set(lowerKey, JSON.stringify(data)))
    .catch(() => {});

  return JSON.parse(cached);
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
  connect: () => redisClient.connect(),
});
