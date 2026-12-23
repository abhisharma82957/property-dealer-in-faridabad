'use client';
import { useState, useEffect } from 'react';
const items = [{ id: 1, type: 'Flat', area: 'Greater Faridabad', price: 6500000, img: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&q=80' }, { id: 2, type: 'House', area: 'Sector 15', price: 15000000, img: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80' }, { id: 3, type: 'Plot', area: 'Sector 28', price: 8500000, img: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=800&q=80' }, { id: 4, type: 'Commercial', area: 'Sector 16', price: 9500000, img: 'https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=800&q=80' }];
const money = n => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(n);
export default function Explorer() {
    const [type, T] = useState('All'), [area, A] = useState('All'), [budget, B] = useState('0'), [saved, S] = useState([]), [only, O] = useState(false), [mode, M] = useState('Buy'), [note, N] = useState('');
    useEffect(() => {
        try {
            S(JSON.parse(localStorage.getItem('faridabad-saved') || '[]'));
        }
        catch { }
    }, []);
    function toggle(id) {
        const next = saved.includes(id) ? saved.filter(x => x !== id) : [...saved, id];
        S(next);
        try {
            localStorage.setItem('faridabad-saved', JSON.stringify(next));
        }
        catch { }
    }
    const filtered = items.filter(x => (type === 'All' || x.type === type) && (area === 'All' || x.area === area) && (!Number(budget) || x.price <= Number(budget)) && (!only || saved.includes(x.id)));
    function submit(e) {
        e.preventDefault();
        const data = new FormData(e.currentTarget);
        const message = Array.from(data.entries()).map(([k, v]) => `${k}: ${v}`).join('\n');
        const phone = (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "918295754197");
        if (phone)
            window.open('https://wa.me/' + phone + '?text=' + encodeURIComponent(message), '_blank', 'noopener,noreferrer');
        else
            N('WhatsApp number is not configured. Please use the main website contact link.');
    }
    return <>
    <section id="explore" className="wrap section">
    <span className="eyebrow">FIND YOUR SPACE</span>
    <h2>Explore Property in Faridabad</h2>
    <div className="tabs">
        {['Buy', 'Rent', 'Sell'].map(x => <button key={x} className={mode === x ? 'active' : ''} onClick={() => M(x)}>
        {x}
        </button>)}
    <button onClick={() => O(!only)} className={only ? 'active' : ''}>♡ Saved (
    {saved.length})
    </button>
    </div>
        {mode === 'Buy' ? <>
        <div className="filters">
        <label>Property type
        <select value={type} onChange={e => T(e.target.value)}>
            {['All', 'Flat', 'House', 'Plot', 'Commercial'].map(x => <option key={x}>
            {x}
            </option>)}
        </select>
        </label>
        <label>Location
        <select value={area} onChange={e => A(e.target.value)}>
            {['All', ...items.map(x => x.area)].map(x => <option key={x}>
            {x}
            </option>)}
        </select>
        </label>
        <label>Maximum budget
        <select value={budget} onChange={e => B(e.target.value)}>
        <option value="0">Any budget</option>
        <option value="7000000">₹70 lakh</option>
        <option value="10000000">₹1 crore</option>
        <option value="20000000">₹2 crore</option>
        </select>
        </label>
        <button onClick={() => { T('All'); A('All'); B('0'); O(false); }}>Reset</button>
        </div>
        <p className="muted">
        {filtered.length} illustrative options · Sample images and budgets, not live listings.
        </p>
        <div className="grid">
            {filtered.map(x => <article className="property" key={x.id}>
            <img src={x.img} alt={'Illustrative ' + x.type} loading="lazy"/>
            <div className="propertybody">
            <button className="heart" aria-label="Toggle shortlist" aria-pressed={saved.includes(x.id)} onClick={() => toggle(x.id)}>
            {saved.includes(x.id) ? '♥' : '♡'}
            </button>
            <small>EXAMPLE · 
            {x.type}
            </small>
            <h3>
            {x.area}
            </h3>
            <strong>
            {money(x.price)}
            </strong>
            <p>Illustrative asking budget</p>
            <a href="#enquiry" onClick={() => { document.getElementById('requirement').value = x.type + ' in ' + x.area; }}>Enquire →</a>
            </div>
            </article>)}
        </div>
        {!filtered.length && <p>No examples match. Reset filters or send a custom requirement.</p>}
        </> : <div className="tile">
        <h3>
        {mode === 'Rent' ? 'Find a rental property' : 'Sell your property without login'}
        </h3>
        <p>Send your requirements for review.</p>
        <a className="button" href="#enquiry">Continue to enquiry</a>
        </div>}
    </section>
    <section id="enquiry" className="wrap section">
    <h2>Tell us what you are looking for.</h2>
    <form onSubmit={submit}>
    <label>Name
    <input name="Name" required autoComplete="name"/>
    </label>
    <label>Mobile
    <input name="Mobile" type="tel" pattern="[0-9+ ()-]{10,16}" required autoComplete="tel"/>
    </label>
    <label>Purpose
    <select name="Purpose" value={mode} onChange={e => M(e.target.value)}>
    <option>Buy</option>
    <option>Rent</option>
    <option>Sell</option>
    </select>
    </label>
    <label>Request type
    <select name="Request">
    <option>Property enquiry</option>
    <option>Site visit request</option>
    <option>Owner listing request</option>
    </select>
    </label>
    <label>Requirement
    <textarea id="requirement" name="Requirement" required placeholder="Sector, budget, property type, preferred visit date"/>
    </label>
    <label className="consent">
    <input type="checkbox" required/> I agree to share these details for my property enquiry.
    </label>
    <button className="button" type="submit">Continue to WhatsApp →</button>
    <p role="status">
    {note}
    </p>
    <a href="https://property-dealer-in-jind.vercel.app/contact">Main website contact</a>
    </form>
    </section>
    {(process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "918295754197") && <a className="floating" href={'https://wa.me/' + (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "918295754197")} aria-label="WhatsApp enquiry">WhatsApp</a>}
    </>;
}
