import rawData from "@/data/cv-data.json";
import type { PortfolioData } from "@/types/portfolio";

export const portfolioData: PortfolioData = rawData as unknown as PortfolioData;

export function extractDriveFileId(url?: string | null): string | null {
  if (!url) return null;
  const match = url.match(/\/d\/([a-zA-Z0-9_-]+)/);
  return match ? match[1] : null;
}

export function getDrivePreviewUrl(url?: string | null): string | null {
  const id = extractDriveFileId(url);
  return id ? `https://drive.google.com/file/d/${id}/preview` : null;
}

export function getDriveThumbnailUrl(url?: string | null, width = 900): string | null {
  const id = extractDriveFileId(url);
  return id ? `https://drive.google.com/thumbnail?id=${id}&sz=w${width}` : null;
}
