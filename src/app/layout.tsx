import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/shared/ThemeProvider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const SITE_URL = "https://sagardas.dev";

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#080810" },
  ],
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Sagar Das | Software Engineer & Full Stack Developer",
    template: "%s | Sagar Das",
  },
  description:
    "Sagar Das — Software Engineer and AI Enthusiast. B.Tech CSE graduate from NIT Agartala. Ex-SWE Intern at Amdocs. Building full-stack platforms with React, Spring Boot, FastAPI, LangGraph and Kubernetes.",
  authors: [{ name: "Sagar Das", url: SITE_URL }],
  creator: "Sagar Das",
  alternates: {
    canonical: SITE_URL,
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_URL,
    title: "Sagar Das | Software Engineer & Full Stack Developer",
    description:
      "Software Engineer and AI Enthusiast building scalable full-stack applications and intelligent systems.",
    siteName: "Sagar Das Portfolio",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Sagar Das — Software Engineer Portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Sagar Das | Software Engineer",
    description:
      "Software Engineer & AI Enthusiast. B.Tech CSE, NIT Agartala. Ex-SWE Intern @Amdocs.",
    images: ["/og-image.png"],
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

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Sagar Das",
  url: SITE_URL,
  jobTitle: "Software Engineer",
  description:
    "Full Stack Developer and AI Enthusiast. B.Tech CSE graduate from NIT Agartala.",
  alumniOf: {
    "@type": "EducationalOrganization",
    name: "National Institute of Technology, Agartala",
    url: "https://www.nita.ac.in",
  },
  hasOccupation: {
    "@type": "Occupation",
    name: "Software Engineer",
    occupationLocation: {
      "@type": "City",
      name: "Pune",
    },
  },
  knowsAbout: [
    "React",
    "Spring Boot",
    "FastAPI",
    "Kubernetes",
    "AWS",
    "LangGraph",
    "RAG",
    "Full Stack Development",
  ],
  sameAs: [
    "https://www.linkedin.com/in/sagar-das-531695260/",
    "https://github.com/iamsagar2510",
    "https://leetcode.com/u/iamsagar2510/",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} font-sans antialiased`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
