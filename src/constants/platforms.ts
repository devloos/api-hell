export const PLATFORMS = [
  "Magento",
  "TikTok Shop",
  "Meta Shop",
  "Walmart Marketplace",
  "Amazon Seller Central",
  "WooCommerce",
  "Salesforce",
  "Shopify",
  "BigCommerce",
  "Commercetools",
  "Wix",
  "Squarespace",
  "ActiveCampaign",
  "Zendesk",
  "HubSpot",
  "Mailchimp",
  "ShipStation",
] as const;

export type Platform = (typeof PLATFORMS)[number];

export const BORDA_WEIGHTS = [3, 2, 1] as const;

export const RANK_LABELS = ["#1 Worst", "#2 Worst", "#3 Worst"] as const;
