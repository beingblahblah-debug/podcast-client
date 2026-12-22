import React from "react";
import type { Metadata } from "next";
import { KEYWORD_LANDING_PAGES } from "@/data/keywordLandingPages";
import KeywordLandingPageView from "@/components/KeywordLandingPageView";

const pageData = KEYWORD_LANDING_PAGES["young-female-podcasters-india"];

export const metadata: Metadata = {
  title: pageData.title,
  description: pageData.metaDescription,
  alternates: {
    canonical: pageData.canonicalUrl,
  },
  openGraph: {
    title: pageData.title,
    description: pageData.metaDescription,
    url: pageData.canonicalUrl,
    type: "website",
    locale: "en_IN",
    images: [
      {
        url: "https://www.harshitadagha.in/images/harshita-dagha-studio-mic.jpg",
        width: 1200,
        height: 630,
        alt: pageData.title,
      },
    ],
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
  twitter: {
    card: "summary_large_image",
    title: pageData.title,
    description: pageData.metaDescription,
    images: ["https://www.harshitadagha.in/images/harshita-dagha-studio-mic.jpg"],
  },
};

export default function YoungFemalePodcastersIndiaPage() {
  return <KeywordLandingPageView page={pageData} />;
}
