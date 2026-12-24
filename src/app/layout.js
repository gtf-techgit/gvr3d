import SmoothScroll from "@/utils/SmoothScroll";
import "./globals.css";
import { prefix } from "../../config";
import Script from "next/script";
import GTMTracker from "@/components/GTMTracker";
import ProjectsProvider from "@/context/ProjectsContext";

export const metadata = {
  title: "Great Value Realty: Upcoming Residential Project in Sector 107 Noida",
  description:
    "Discover the upcoming residential project by Great Value Realty in Sector 107, Noida. Launching soon, register now to receive exclusive updates, RERA details, and early access.",
  keywords:
    "Upcoming projects in Sector 107 Noida, new residential projects in Sector 107 Noida, upcoming luxury projects in Noida, Great Value Upcoming projects in Noida, great value realty upcoming projects",
  authors: [{ name: "Great Value Realty" }],
  icons: {
    icon: `${prefix}favicon.png`,
  },
  alternates: {
    canonical: "https://greatvaluerealty.com/coming-soon/",
  },
  openGraph: {
    title:
      "Great Value Realty: Upcoming Residential Project in Sector 107 Noida",
    description:
      "Discover the upcoming residential project by Great Value Realty in Sector 107, Noida. Launching soon, register now to receive exclusive updates, RERA details, and early access.",
    url: "https://greatvaluerealty.com/",
    siteName: "Great Value Realty",
    type: "website",
    images: [
      {
        url: "https://greatvaluerealty.com/gvr-og-img.jpg",
        width: 1200,
        height: 630,
        alt: "Great Value Realty: Upcoming Residential Project in Sector 107 Noida",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title:
      "Great Value Realty: Upcoming Residential Project in Sector 107 Noida",
    description:
      "Discover the upcoming residential project by Great Value Realty in Sector 107, Noida. Launching soon, register now to receive exclusive updates, RERA details, and early access.",
    images: ["https://greatvaluerealty.com/gvr-og-img.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
  other: {
    "distribution": "Global",
    "Language": "English",
    "doc-type": "Public",
    "HandheldFriendly": "true",
    "revisit-after": "1 days",
    "rating": "safe for kids",
    "expires": "never",
    "YahooSeeker": "all, index, follow",
    "msnbot": "all, index, follow",
  },
};
export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href={`${prefix}favicon.png`} type="image/png" />     
          {/* Google Tag Manager */}
  <Script id="gtm-head" strategy="beforeInteractive">
    {`
      (function(w,d,s,l,i){
        w[l]=w[l]||[];
        w[l].push({'gtm.start': new Date().getTime(), event:'gtm.js'});
        var f=d.getElementsByTagName(s)[0],
            j=d.createElement(s),
            dl=l!='dataLayer'?'&l='+l:'';
        j.async=true;
        j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;
        f.parentNode.insertBefore(j,f);
      })(window,document,'script','dataLayer','GTM-WBS6JXT7');
    `}
  </Script>  

   {/* JSON-LD Schema */}
        <Script id="schema" type="application/ld+json" strategy="afterInteractive">
          {`
            {
              "@context": "https://schema.org",
              "@type": "Organization",
              "name": "Great Value Realty",
              "alternateName": "GVR",
              "url": "https://greatvaluerealty.com/coming-soon/",
              "logo": "https://greatvaluerealty.com/assets/frontend/images/logo.png",
              "contactPoint": {
                "@type": "ContactPoint",
                "telephone": "7777079770",
                "contactType": "customer service",
                "contactOption": "TollFree",
                "areaServed": "IN",
                "availableLanguage": ["en","Hindi"]
              },
              "sameAs": [
                "https://www.facebook.com/greatvaluerealty/",
                "https://x.com/GreatValueGroup",
                "https://www.instagram.com/greatvalue_realty/",
                "https://www.youtube.com/@greatvaluerealty",
                "https://www.linkedin.com/company/greatvaluerealty/"
              ]
            }
          `}
        </Script>
      </head>
      <body className="bg-black text-white">
         <noscript>
    <iframe
      src="https://www.googletagmanager.com/ns.html?id=GTM-WBS6JXT7"
      height="0"
      width="0"
      style={{ display: "none", visibility: "hidden" }}
    />
  </noscript>
        <SmoothScroll />
        <GTMTracker/>
        <ProjectsProvider>
        {children}
        </ProjectsProvider>
      </body>
    </html>
  );
}
