import type { Metadata } from "next";
import { SITE_URL, CONTACT } from "./constants";

export const siteMetadata: Metadata = {
  title: {
    default: "Sharayu Patil — Data Analyst & Business Intelligence",
    template: "%s | Sharayu Patil",
  },
  description:
    "Aspiring Data Analyst specializing in SQL Analytics, Power BI, Python, Dashboard Development, and Business Intelligence. Turning data into actionable business insights.",
  keywords: [
    "Data Analyst",
    "Business Intelligence",
    "SQL Analytics",
    "Power BI",
    "Python Analytics",
    "Data Visualization",
    "KPI Reporting",
    "Dashboard Development",
    "EDA",
    "Predictive Analytics",
    "Sharayu Patil",
  ],
  authors: [{ name: CONTACT.name, url: SITE_URL }],
  creator: CONTACT.name,
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: SITE_URL,
    title: "Sharayu Patil — Data Analyst & Business Intelligence",
    description:
      "Turning raw data into actionable business insights. SQL, Power BI, Python, dashboards.",
    siteName: "Sharayu Patil Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Sharayu Patil — Data Analyst",
    description: "Turning raw data into actionable business insights.",
    creator: "@sharayu02",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};
