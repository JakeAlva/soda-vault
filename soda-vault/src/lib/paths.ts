import path from "path";

export const ROOT = process.cwd();
export const DATA_DIR = path.join(ROOT, "data");
export const UPLOAD_DIR = path.join(ROOT, "public", "uploads");

export const PRODUCTS_PATH = path.join(DATA_DIR, "products.json");
export const PAGES_PATH = path.join(DATA_DIR, "pages.json");
