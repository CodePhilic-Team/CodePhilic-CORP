import "./globals.css";
import { Inter, Inter_Tight, Space_Grotesk, Space_Mono, Orbitron } from "next/font/google";
import { ThemeProvider } from "@/components/theme-provider";
import {
  metadata,
  viewport,
  organizationStructuredData,
  websiteStructuredData,
  servicesStructuredData,
  projectsStructuredData,
  individualTeamStructuredData,
  faqStructuredData,
} from "./metaData";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const interTight = Inter_Tight({
  variable: "--font-inter-tight",
  subsets: ["latin"],
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({ variable: "--font-space-grotesk", subsets: ["latin"], display: "swap" });
const spaceMono = Space_Mono({ variable: "--font-space-mono", subsets: ["latin"], weight: ["400", "700"], display: "swap" });

const orbitron = Orbitron({ variable: "--font-orbitron", subsets: ["latin"], display: "swap" });

export { viewport };
export { metadata };

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${inter.variable} ${interTight.variable} ${spaceGrotesk.variable} ${spaceMono.variable} ${orbitron.variable}`}
    >
      <head>
        {/* Structured Data - Organization Schema */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationStructuredData),
          }}
          suppressHydrationWarning
        />

        {/* Structured Data - WebSite Schema */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(websiteStructuredData),
          }}
          suppressHydrationWarning
        />

        {/* Structured Data - Services Schema (OfferCatalog) */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(servicesStructuredData),
          }}
          suppressHydrationWarning
        />

        {/* Structured Data - Software Applications & Projects Schema */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@graph": projectsStructuredData,
            }),
          }}
          suppressHydrationWarning
        />

        {/* Structured Data - Team Members & Leadership (Person) */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@graph": individualTeamStructuredData,
            }),
          }}
          suppressHydrationWarning
        />

        {/* Structured Data - FAQ Page (Search & AI-Ready) */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(faqStructuredData),
          }}
          suppressHydrationWarning
        />


        {/* Preconnect to external domains */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
      </head>
      <body className="font-sans antialiased overflow-x-hidden">
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
