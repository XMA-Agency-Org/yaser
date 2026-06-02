export interface Brand {
  name: string
  origin: string
  note: string
  ig?: string
  web?: string
}

// A — Modern · Accessible-Luxury · UAE / GCC local (the Kayali & Laverne lane)
export const groupA: Brand[] = [
  { name: 'Kayali', origin: 'Dubai, UAE', note: 'Co-anchor. Founder-led by Mona Kattan — global proof the modern Arabian play works.', ig: '@kayali', web: 'https://us.kayali.com/' },
  { name: 'Laverne', origin: 'Riyadh, KSA', note: 'Co-anchor, homegrown. Est. 2017; ownable Arabian-leopard identity, 720K.', ig: '@laverneksa', web: 'https://laverne.com/en/' },
  { name: 'Gissah', origin: 'Kuwait', note: '"Gissah" means story. Oriental tradition meets global appeal, attainable, 552K.', ig: '@gissahofficial', web: 'https://gissahuae.com/' },
  { name: 'Assaf', origin: 'KSA', note: '"Greatness or Nothing." Breakout Saudi house (2022) — bold, design-led, ~1M.', ig: '@assafperfumes', web: 'https://3saf.com/en' },
  { name: 'Reef', origin: 'KSA', note: 'Contemporary Saudi house (2018), Gulf-inspired; clean modern identity, ~1M.', ig: '@reefperfumes', web: 'https://reefperfumes.com/en' },
  { name: 'Ateej', origin: 'Kuwait', note: 'Kuwaiti house (2008) reviving oriental scents with a refined modern touch.', ig: '@ateej_oud', web: 'https://ateejperfumes.com/en/' },
  { name: 'IBRAQ', origin: 'KSA', note: 'Heritage Saudi luxury (Ibrahim Al Qurashi), rebranded modern; oud & home, ~1M.', ig: '@ibrahimalqurashi', web: 'https://uae.ibrahimalqurashi.com/en' },
  { name: 'Ghawali', origin: 'Dubai, UAE', note: 'Modern oriental niche by Chalhoub Group — the clearest "premium-feel UAE" reference.', ig: '@ghawaliofficial', web: 'https://ae.ghawali.com/' },
  { name: 'Hind Al Oud', origin: 'UAE', note: 'Emirati (Mohamed Hilal Group) — "a scent for every emotion." Strong DTC, 145K.', ig: '@hindaloud', web: 'https://www.hind-aloud.com/' },
  { name: 'Anfasic Dokhoon', origin: 'Dubai, UAE', note: '"Crafted in the UAE" — luxury dokhoon and rituals, Dubai Mall presence.', ig: '@anfasicdokhoon', web: 'https://www.anfasic.ae/' },
  { name: 'Khaltat', origin: 'GCC', note: 'Blends of Love (Mohamed Hilal Group) — clean, emotion-led, sold GCC-wide.', ig: '@khaltat', web: 'https://www.khaltate.com/' },
  { name: 'Mubkhar', origin: 'KSA', note: 'Modern Saudi scent-ritual brand — body, home, bakhoor. Sharp young design, 165K.', ig: '@mubkhar', web: 'https://sa.mubkhar.com/' },
]

// B — UAE-only · same positioning & price (~AED 350) — the direct comparables
export const groupB: Brand[] = [
  { name: 'Orientica', origin: 'Dubai, UAE', note: 'By Al Haramain — the closest comparable: crystal bottles, oriental-Western design, AED 200–400. Study hardest.', ig: '@orienticaperfumes', web: 'https://www.orienticaperfumes.com/' },
  { name: 'Lattafa', origin: 'Sharjah, UAE', note: 'The category\'s marketing benchmark; crystal-bottle heroes (Khamrah). Built scale social-first.', ig: '@lattafa_perfumes', web: 'https://www.lattafa-usa.com/' },
  { name: 'Afnan', origin: 'Dubai, UAE', note: 'Masstige done confidently; viral global heroes (9PM, Supremacy).', ig: '@afnanperfumes', web: 'https://afnanperfumes.com/' },
  { name: 'Armaf', origin: 'UAE', note: 'Crystal-look bottles, Western-coded scents. Proof the "looks expensive" play scales, 2M.', ig: '@armaf_official', web: 'https://armaf.com/' },
  { name: 'Rasasi', origin: 'Dubai, UAE', note: 'Family Dubai house since 1979; French-meets-Oriental quality at accessible prices.', ig: '@rasasigcc', web: 'https://www.rasasi.com/' },
  { name: 'Swiss Arabian', origin: 'Sharjah, UAE', note: 'The UAE\'s first manufacturer (1974); deep Arabian catalogue with modern lines.', ig: '@swissarabianperfumes', web: 'https://uae.swissarabian.com/' },
]

// C — Western luxury (craft, bottle design & storytelling references)
export const groupCWestern: Brand[] = [
  { name: 'Roja Parfums', origin: 'London, UK', note: 'British haute perfumery; opulent jewel-like bottles. The high end of crystal flaconnage.', ig: '@rojaparfums', web: 'https://rojalondon.com/' },
  { name: 'Xerjoff', origin: 'Turin, Italy', note: 'Italian luxury; ornate caps and collectible design. Premium materials and finish.', ig: '@xerjoff', web: 'https://www.xerjoff.com/' },
  { name: 'Creed', origin: 'France / UK', note: 'Heritage-luxury authority, crest-led identity. The classic prestige playbook.', ig: '@creedfragrance', web: 'https://www.creedfragrances.com/' },
  { name: 'Maison Francis Kurkdjian', origin: 'Paris, France', note: 'The accessible-to-aspirational bridge; Baccarat Rouge as a cultural object.', ig: '@maisonfranciskurkdjian', web: 'https://www.franciskurkdjian.com/' },
  { name: 'Parfums de Marly', origin: 'Paris, France', note: 'Heritage codes (the horse crest) for a modern, status-driven buyer.', ig: '@parfumsdemarly', web: 'https://parfums-de-marly.com/' },
  { name: 'Initio Parfums Privés', origin: 'Paris, France', note: 'Dark "mystique / aphrodisiac" storytelling; a clear modern visual signature.', ig: '@initioparfumsprives', web: 'https://initioparfums.com/' },
  { name: 'Byredo', origin: 'Stockholm, Sweden', note: 'Minimalist, gallery-like art direction. The template for restrained modern luxury.', ig: '@officialbyredo', web: 'https://www.byredo.com/' },
]

// C — UAE / local-region luxury (the homegrown prestige tier)
export const groupCLocal: Brand[] = [
  { name: 'Amouage', origin: 'Muscat, Oman', note: 'The GCC luxury benchmark. Bottle-as-art-object; heritage at world-class level.', ig: '@amouageofficial', web: 'https://amouage.com/' },
  { name: 'Ojar', origin: 'Oman', note: 'Founder-led niche luxury (2020); Omani frankincense & rose, modern global sensibility.', ig: '@ojarofficial', web: 'https://ojarofficial.com/' },
  { name: 'Widian', origin: 'Abu Dhabi, UAE', note: 'AJ Arabia. Modern Emirati luxury; the local aspirational model for this brief.', ig: '@widianofficial', web: 'https://www.widian.com/' },
  { name: 'The Spirit of Dubai', origin: 'Dubai, UAE', note: 'Nabeel. Ultra-luxe collectible bottles; Dubai-as-icon storytelling.', ig: '@thespiritofdubai', web: 'https://www.thespiritofdubai.com/' },
  { name: 'Fragrance Du Bois', origin: 'Dubai, UAE', note: 'Sustainable luxury oud; clean Western-meets-Arabian design, run from Dubai.', ig: '@fragrancedubois', web: 'https://fragrancedubois.com/' },
  { name: 'Abdul Samad Al Qurashi', origin: 'KSA', note: 'Heritage royal-oud luxury — the deep-tradition reference for oud and attar.', ig: '@asq.eng', web: 'https://www.abdulsamadalqurashi.com/' },
  { name: 'Arabian Oud', origin: 'Riyadh, KSA', note: 'The Middle East\'s largest perfume retailer; premium / royal lines, 1M.', ig: '@arabianoud', web: 'https://www.arabianoud.com/' },
  { name: 'Ajmal', origin: 'Dubai, UAE', note: 'Vertically integrated heritage house since 1951. The institution reference.', ig: '@ajmalperfumes', web: 'https://www.ajmal.com/' },
]

// curated subsets used on the analysis slides
export const competitiveSet: Brand[] = [
  { name: 'Orientica', origin: 'by Al Haramain', note: 'The closest archetype to study. Crystal-style bottles, Arabic-oriental scent, Western-luxury codes, ~AED 200–400. ~291K IG.' },
  { name: 'Lattafa', origin: 'Sharjah, UAE', note: 'The marketing benchmark of the category. "Khamrah" literally ships in a crystal bottle. A global brand built social-first.' },
  { name: 'Armaf', origin: 'UAE', note: 'Crystal-look bottles, Western-coded scents, accessible price. Proof the "looks expensive, isn\'t" play scales.' },
  { name: 'Afnan', origin: 'Dubai, UAE', note: 'Same band; "9PM" and "Supremacy" went viral worldwide. Masstige executed with confidence.' },
]

export const aspirational: Brand[] = [
  { name: 'Amouage', origin: 'Oman', note: 'The GCC luxury benchmark; the bottle is an art object. The reference for "Arabian heritage, world-class execution."' },
  { name: 'Widian', origin: 'Abu Dhabi', note: 'AJ Arabia. Modern Emirati luxury done right; the template for contemporary Arabic prestige.' },
  { name: 'Kayali', origin: 'Dubai', note: 'The model the owner can realistically aim for: modern, social-native, high-end-feeling, built on a layering ritual and a strong brand voice.' },
]

// positioning map points — x = price (0 left, low → 100 right, high)
//                          y = perceived luxury (0 bottom → 100 top)
export interface MapPoint {
  label: string
  x: number
  y: number
  target?: boolean
}

export const positioningPoints: MapPoint[] = [
  { label: 'Lattafa', x: 13, y: 24 },
  { label: 'Armaf', x: 20, y: 38 },
  { label: 'Afnan', x: 31, y: 22 },
  { label: 'Orientica', x: 38, y: 50 },
  { label: 'The Brand', x: 47, y: 72, target: true },
  { label: 'Kayali', x: 54, y: 56 },
  { label: 'Widian', x: 74, y: 84 },
  { label: 'Amouage', x: 88, y: 93 },
]
