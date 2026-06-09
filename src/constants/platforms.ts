export const PLATFORMS = [
  "Magento (Adobe Commerce)",
  "TikTok Shop",
  "Meta Shop (Commerce Manager)",
  "Walmart Marketplace",
  "Amazon Seller Central (SP-API)",
  "WooCommerce",
  "Salesforce Commerce Cloud",
  "Shopify / Shopify Plus",
  "BigCommerce",
  "Commercetools",
  "Wix / Squarespace eCommerce",
] as const

export type Platform = (typeof PLATFORMS)[number]

export const BORDA_WEIGHTS = [3, 2, 1] as const

export const RANK_LABELS = ["#1 Worst", "#2 Worst", "#3 Worst"] as const
