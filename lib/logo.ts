import { Vendor } from "./types/vendor";

/**
 * Get company logo URL with fallback to Clearbit
 */
export function getCompanyLogoUrl(vendor: Vendor): string {
  // If logo_url is provided in CSV, use it
  if (vendor.logo_url && vendor.logo_url.trim()) {
    return vendor.logo_url;
  }

  // Extract domain from website
  if (vendor.website) {
    try {
      const url = new URL(vendor.website);
      const domain = url.hostname.replace("www.", "");
      return `https://logo.clearbit.com/${domain}`;
    } catch (e) {
      // Invalid URL, return placeholder
      return getPlaceholderLogo(vendor.name);
    }
  }

  // Fallback to placeholder
  return getPlaceholderLogo(vendor.name);
}

/**
 * Generate a placeholder logo with company initials
 */
export function getPlaceholderLogo(name: string): string {
  const initials = name
    .split(" ")
    .map((word) => word[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);

  // Generate a simple SVG placeholder with initials
  const svg = `
    <svg width="80" height="80" xmlns="http://www.w3.org/2000/svg">
      <rect width="80" height="80" fill="#e5e7eb"/>
      <text x="50%" y="50%" text-anchor="middle" dy=".35em" font-family="Arial" font-size="32" fill="#6b7280">${initials}</text>
    </svg>
  `;

  return `data:image/svg+xml;base64,${btoa(svg)}`;
}
