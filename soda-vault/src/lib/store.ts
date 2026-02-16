import fs from "fs/promises";
import { PRODUCTS_PATH, PAGES_PATH } from "@/lib/paths";
import type { Product, Page } from "@/lib/types";

async function readJson<T>(filePath: string, fallback: T): Promise<T> {
  try {
    const raw = await fs.readFile(filePath, "utf-8");
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

async function writeJson<T>(filePath: string, data: T): Promise<void> {
  const tmp = filePath + ".tmp";
  await fs.writeFile(tmp, JSON.stringify(data, null, 2), "utf-8");
  await fs.rename(tmp, filePath);
}

export async function listProducts(): Promise<Product[]> {
  return readJson<Product[]>(PRODUCTS_PATH, []);
}

export async function saveProducts(products: Product[]): Promise<void> {
  await writeJson(PRODUCTS_PATH, products);
}

export async function listPages(): Promise<Page[]> {
  return readJson<Page[]>(PAGES_PATH, []);
}

export async function savePages(pages: Page[]): Promise<void> {
  await writeJson(PAGES_PATH, pages);
}
