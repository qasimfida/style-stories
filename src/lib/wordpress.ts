import "server-only";

import { decodeHTML } from "entities";
import { getWordPressMediaBase } from "./wordpress-media";

async function fetchWordPress<T>(path: string, params: Record<string, string>, allowNotFound = false): Promise<T | undefined> {
  const api = process.env.WORDPRESS_API_URL;
  if (!api) return;

  const url = new URL(path, api.endsWith("/") ? api : api + "/");
  url.search = new URLSearchParams(params).toString();

  const response = await fetch(url, {
    ...(process.env.NODE_ENV === "development"
      ? { cache: "no-store" }
      : { next: { revalidate: 60 } }),
    signal: AbortSignal.timeout(3000),
  });
  if (allowNotFound && response.status === 404) return;
  if (!response.ok) throw new Error(`WordPress responded with HTTP ${response.status}`);

  return response.json();
}

export async function getStoryTitle(): Promise<string | undefined> {
  const slug = process.env.WORDPRESS_PAGE_SLUG;
  if (!slug) return;

  try {
    const pages = await fetchWordPress<{ title?: { rendered?: string } }[]>("pages", {
      slug,
      status: "publish",
      per_page: "1",
      _fields: "title",
    });
    const title = pages?.[0]?.title?.rendered;
    return title ? decodeHTML(title).trim() || undefined : undefined;
  } catch (error) {
    console.warn("Unable to load the WordPress story title", error);
  }
}

type StoreImage = { id: number; src: string; alt: string };

type StoreProduct = {
  id: number;
  name: string;
  slug: string;
  images: StoreImage[];
  prices: {
    price: string;
    currency_code: string;
    currency_minor_unit: number;
  };
};

const productsPath = "../../wc/store/v1/products";
const productFields = "id,name,slug,prices,images";

function isWordPressImage(image: StoreImage) {
  const media = getWordPressMediaBase();
  if (!media || !URL.canParse(image.src)) return false;

  const url = new URL(image.src);
  return url.origin === media.origin && !url.search &&
    url.pathname.startsWith(media.pathname.replace(/\/$/, "") + "/");
}

function toProduct({ id, name, slug, prices }: StoreProduct) {
  return {
    id,
    slug,
    name: decodeHTML(name),
    price: prices.price === "" ? undefined : new Intl.NumberFormat("en", {
      style: "currency",
      currency: prices.currency_code,
    }).format(Number(prices.price) / 10 ** prices.currency_minor_unit),
  };
}

export async function getProducts() {
  try {
    const products = await fetchWordPress<StoreProduct[]>(productsPath, {
      catalog_visibility: "catalog",
      _fields: productFields,
    });

    return products?.map((product) => ({
      ...toProduct(product),
      cover: product.images.find(isWordPressImage),
    }));
  } catch (error) {
    console.warn("Unable to load WooCommerce products", error);
  }
}

export async function getProduct(slug: string) {
  const product = await fetchWordPress<StoreProduct>(
    `${productsPath}/${encodeURIComponent(slug)}`,
    { _fields: productFields },
    true,
  );

  if (product) {
    return { ...toProduct(product), images: product.images.filter(isWordPressImage) };
  }
}
