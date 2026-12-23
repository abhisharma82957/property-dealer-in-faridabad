import './globals.css';
const base = process.env.NEXT_PUBLIC_SITE_URL;
export const metadata = { title: 'Property Dealer in Faridabad | Buy, Sell & Rent Property', description: 'Property dealer in Faridabad for flats, houses, residential plots and commercial property. Only 1% brokerage. Contact Abhishek Sharma for honest deals.', ...(base ? { metadataBase: new URL(base), alternates: { canonical: '/' } } : {}), openGraph: { title: 'Property Dealer in Faridabad | Satyanarayan', description: 'Explore property options across Faridabad and Greater Faridabad.', type: 'website' } };
export default function Layout({ children }) {
    return <html lang="en">
    <body>
    {children}
    </body>
    </html>;
}
