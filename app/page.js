import Explorer from './explorer';
const main = 'https://property-dealer-in-jind.vercel.app';
export default function Page() {
    return <>
    <header>
    <a className="brand" href="/">SATYANARAYAN 
    <small>PROPERTY • FARIDABAD</small>
    </a>
    <nav>
    <a href="#explore">Explore</a>
    <a href="#locations">Locations</a>
    <a href="#brokerage">1% Brokerage</a>
    <a href={main}>Main website ↗</a>
    </nav>
    <a className="button" href="#enquiry">Get in touch</a>
    </header>
    <main>
    <section className="hero">
    <div className="wrap">
    <span className="eyebrow">FARIDABAD · HARYANA · DELHI NCR</span>
    <h1>Property Dealer
    <br />in Faridabad
    <span>.</span>
    </h1>
    <p>Buy, sell or rent property in Faridabad. Explore flats, independent houses, residential plots and commercial spaces with Abhishek Sharma.</p>
    <a className="button" href="#explore">Explore properties →</a> 
    <a className="outline" href="#enquiry">Sell your property</a>
    </div>
    </section>
    <section id="brokerage" className="wrap section">
      <span className="eyebrow">HONEST PROPERTY DEALING</span>
      <h2>Only 1% Brokerage</h2>
      <p>Transparent property dealing with Abhishek Sharma. We charge only 1% brokerage, with no hidden brokerage charges or false promises.</p>
      <p>Confirm property availability, actual price and brokerage terms before proceeding. We connect buyers and sellers and assist with property enquiries and visits.</p>
      <a className="button" href="#enquiry">Discuss your property requirement</a>
    </section>
    <Explorer />
    <section className="wrap section">
    <span className="eyebrow">BUY · SELL · RENT</span>
    <h2>Property for Sale in Faridabad</h2>
    <div className="grid">
        {[["Residential Plots in Faridabad", "Compare plot dimensions, road access, land use and ownership documents before buying."], ["2 BHK & 3 BHK Flats in Faridabad", "Explore apartment requirements in Greater Faridabad and Neharpar, including parking, maintenance and possession preferences."], ["Independent Houses in Faridabad", "Share your preferred sector, built-up area and budget for an independent house."], ["Commercial Property in Faridabad", "Enquire about shops, offices and commercial spaces based on permitted use and business requirements."], ["Rental Property in Faridabad", "Send your rental budget, preferred location and move-in date."], ["Sell Your Property in Faridabad", "Owners can submit property details without creating an account for review."]].map(([a, b]) => <article className="tile" key={a}>
        <h3>
        {a}
        </h3>
        <p>
        {b}
        </p>
        <a href="#enquiry">Send requirement →</a>
        </article>)}
    </div>
    </section>
    <section id="locations" className="wrap section">
    <span className="eyebrow">KNOW YOUR NEIGHBOURHOOD</span>
    <h2>Explore Faridabad, one sector at a time.</h2>
    <div className="grid">
        {[['Sector 15 & 16', 'Established residential neighbourhoods. Compare independent houses, plots and access to daily amenities.'], ['Sector 21C & 28', 'Explore residential options and assess connectivity, parking and local facilities.'], ['Greater Faridabad', 'Compare apartments and residential plots across Sectors 75–89. Check project approvals and possession status.']].map(([a, b]) => <article className="tile" key={a}>
        <h3>
        {a}
        </h3>
        <p>
        {b}
        </p>
        <a href="#enquiry">Request options →</a>
        </article>)}
    </div>
    </section>
    <section className="wrap section">
    <h2>Choosing a Real Estate Agent in Faridabad</h2>
    <p>Whether you need a flat, independent house, residential plot or commercial space, start by defining your budget, preferred sector and intended use. Compare total acquisition costs, ownership records, applicable Haryana RERA registration and access to roads and public transport before making a commitment.</p>
    <p>When comparing the best property dealer in Faridabad for your needs, ask about brokerage fees, local experience and document verification. Satyanarayan Property Dealer accepts property requirements and owner enquiries. Availability, prices and local assistance must be confirmed before any transaction.</p>
    <a href={main + '/properties'}>Explore our main property website →</a>
    </section>
    <section className="wrap section">
    <h2>Frequently asked questions</h2>
        {[['What is your brokerage fee?', 'We charge only 1% brokerage. Confirm the applicable terms before proceeding.'], ['How can I find a property in Faridabad?', 'Submit your budget, location and property type through the enquiry form.'], ['Can I list my property without login?', 'Yes. Use the owner enquiry option to send your details for review. This does not automatically publish a listing.'], ['What should I check before buying?', 'Verify title, approvals, applicable RERA registration, outstanding dues and the sale agreement with qualified professionals.'], ['Are the displayed properties available?', 'The cards are illustrative search examples, not verified live inventory. Request current options before visiting.']].map(([q, a]) => <details key={q}>
        <summary>
        {q}
        </summary>
        <p>
        {a}
        </p>
        </details>)}
    </section>
    </main>
    <section className="wrap section">
    <h2>Contact Your Property Dealer in Faridabad</h2>
    <article className="tile">
    <h3>Abhishek Sharma</h3>
    <p>Satyanarayan Property Dealer · Property enquiries</p>
    <p>
    <a href="tel:+918295754197">+91 82957 54197</a>
    </p>
    <a className="button" href="tel:+918295754197">Call Now</a> 
    <a className="button" href="https://wa.me/918295754197">WhatsApp</a>
    </article>
    </section>
    <footer>
    <strong>Satyanarayan Property Dealer</strong>
    <p>Abhishek Sharma · Faridabad property enquiries · Haryana</p>
    <a href={main}>Main website</a> · 
    <a href={main + '/contact'}>Contact</a> · 
    <a href={main + '/blog'}>Property guides</a>
    </footer>
    </>;
}
