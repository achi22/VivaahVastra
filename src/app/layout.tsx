import type { Metadata } from "next";
import "./globals.css";
import ClientLayout from "./client-layout";

export const metadata: Metadata = {
  title: "VivaahVastra — Beautiful Marriage Invitations | Indian Wedding Cards",
  description:
    "Order beautiful, customizable marriage invitation cards for Hindu, Muslim, Sikh, Christian & all Indian weddings. Free demo card, home delivery across India. Trusted by 5000+ families.",
  keywords: [
    "wedding cards", "marriage invitation", "shaadi card", "vivaah", "Indian wedding",
    "Hindu wedding card", "Muslim wedding card", "Sikh wedding card", "Christian wedding card",
    "wedding invitation online", "custom wedding cards India", "home delivery wedding cards",
  ],
  openGraph: {
    title: "VivaahVastra — Beautiful Marriage Invitations for Indian Weddings",
    description:
      "Handcrafted wedding cards for every Indian tradition. Free demo, home delivery, 100% customizable. Trusted by 5000+ families.",
    type: "website",
    locale: "en_IN",
    siteName: "VivaahVastra",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <meta name="theme-color" content="#800020" />
        <link rel="icon" href="/favicon.ico" />
        {/* Hindi language placeholder */}
        <link rel="alternate" hrefLang="hi" href="/" />
      </head>
      <body className="antialiased">
        <ClientLayout>{children}</ClientLayout>
      </body>
    </html>
  );
}
