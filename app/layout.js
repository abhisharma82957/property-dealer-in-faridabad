import "./globals.css";

const base =
  "https://property-dealer-in-faridabad.vercel.app";

export const metadata = {
  metadataBase: new URL(base),

  title:
    "Property Dealer in Faridabad | Buy, Sell & Rent Property",

  description:
    "Property dealer in Faridabad for flats, houses, residential plots and commercial property. Only 1% brokerage. Contact Abhishek Sharma for honest deals.",

  keywords: [
    "Property Dealer in Faridabad",
    "Property in Faridabad",
    "Real Estate Agent in Faridabad",
    "Best Property Dealer in Faridabad",
    "Property for Sale in Faridabad",
    "Residential Plots in Faridabad",
    "Flats in Faridabad",
    "House for Sale in Faridabad",
    "Commercial Property in Faridabad",
    "Property Dealer in Greater Faridabad",
    "Property in Neharpar Faridabad",
    "Property Broker in Faridabad",
    "2 BHK Flats in Faridabad",
    "3 BHK Flats in Faridabad",
    "Rental Property in Faridabad",
    "Satyanarayan Property Dealer",
  ],

  authors: [
    {
      name: "Abhishek Sharma",
    },
  ],

  creator: "Abhishek Sharma",

  publisher: "Satyanarayan Property Dealer",

  alternates: {
    canonical: base + "/",
  },

  verification: {
    google:
      "d_G80ysgBO7uIBpWCE53ebjo20OA6EHwBHtli5MNecc",
  },

  robots: {
    index: true,
    follow: true,

    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },

  openGraph: {
    title:
      "Property Dealer in Faridabad | Only 1% Brokerage",

    description:
      "Buy, sell and rent flats, houses, plots and commercial properties in Faridabad with Satyanarayan Property Dealer. Transparent 1% brokerage.",

    url: base + "/",

    siteName: "Satyanarayan Property Dealer",

    locale: "en_IN",

    type: "website",
  },

  twitter: {
    card: "summary",

    title:
      "Property Dealer in Faridabad | Only 1% Brokerage",

    description:
      "Explore residential and commercial properties in Faridabad. Contact Abhishek Sharma for transparent property dealing.",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en-IN">
      <body>
        {children}
      </body>
    </html>
  );
}
