import { readFile, writeFile } from "fs/promises";
import path from "path";

const CONTENT_DIR = path.join(process.cwd(), "content", "survival");

export async function readGuideMdx(slug: string): Promise<string> {
  const filePath = path.join(CONTENT_DIR, `${slug}.mdx`);
  return readFile(filePath, "utf-8");
}

export async function writeGuideMdx(slug: string, content: string): Promise<void> {
  const filePath = path.join(CONTENT_DIR, `${slug}.mdx`);
  await writeFile(filePath, content, "utf-8");
}
