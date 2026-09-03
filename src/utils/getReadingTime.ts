const WORDS_PER_MINUTE = 200;

/** Estimated reading time from raw markdown/mdx body content. */
export default function getReadingTime(body?: string): string {
  if (!body) return "1 min read";

  const plainText = body
    .replace(/```[\s\S]*?```/g, " ") // fenced code blocks
    .replace(/`[^`]*`/g, " ") // inline code
    .replace(/!\[[^\]]*\]\([^)]*\)/g, " ") // images
    .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1") // links -> keep visible text
    .replace(/^import .*$/gm, " ") // mdx imports
    .replace(/<[^>]+>/g, " ") // html/jsx tags
    .replace(/[#>*_~`-]/g, " "); // markdown punctuation

  const words = plainText.trim().split(/\s+/).filter(Boolean).length;
  const minutes = Math.max(1, Math.round(words / WORDS_PER_MINUTE));

  return `${minutes} min read`;
}
