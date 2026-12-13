const BLOCK_URL =
  "https://registry.builddetroit.xyz/api/registry/blocks/russell-industrial-center";

const SELF_SLUGS = new Set(["go-take-media", "gotakemedia", "go-take"]);

function hostOf(url) {
  try {
    return new URL(url).hostname.toLowerCase().replace(/^www\./, "");
  } catch {
    return "";
  }
}

export function isThisSite(member) {
  if (!member) return true;
  const slug = String(member.slug || "").toLowerCase();
  if (SELF_SLUGS.has(slug)) return true;
  const compact = String(member.name || "")
    .toLowerCase()
    .replace(/[^a-z0-9]/g, "");
  if (compact === "gotakemedia") return true;
  const host = hostOf(member.websiteUrl);
  if (!host) return false;
  if (host === "gotakemedia.com" || host === "go-take-media.vercel.app") return true;
  if (host.startsWith("go-take-media")) return true;
  return false;
}

export async function getBlockMembers() {
  try {
    const response = await fetch(BLOCK_URL, { next: { revalidate: 60 } });
    if (!response.ok) return [];
    const data = await response.json();
    const members = data?.block?.members;
    if (!Array.isArray(members)) return [];
    return members.filter((member) => member?.name && member?.websiteUrl && !isThisSite(member));
  } catch {
    return [];
  }
}
