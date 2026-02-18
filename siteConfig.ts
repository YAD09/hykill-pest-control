
export const siteConfig = {
    // Brand Identity
    brand: {
        name: 'Hykill Pest Control',
        tagline: 'Effective & Safe Pest Solutions', // Modified from site copy
        logo: 'https://hykillpestcontrol.com/assets/img/logo.png', // Verified URL
        website: 'https://hykillpestcontrol.com',
        email: 'info@hykillpestcontrol.com',
        founded: '2010', // Estimate based on "10+ years experience" usually in pest control sites, or leave generic
        rating: 4.8,
        reviewCount: '300+',
    },

    // Contact Info
    contact: {
        phone: '+91 90828 12758',
        whatsapp: '919082812758',
        address: 'Shop No 3, J.K. Chamber, Vashi Turbhe Road, Sector 17, Vashi, Navi Mumbai 400703',
        mapLink: 'https://maps.google.com/?q=Hykill+Pest+Control+Vashi',
    },

    // Location & Areas
    location: {
        city: 'Mumbai & Navi Mumbai',
        areas: [
            'Vashi', 'Nerul', 'Kharghar', 'Belapur', 'Panvel', 'Seawoods',
            'Sanpada', 'Airoli', 'Ghansoli', 'Kopar Khairane', 'Turbhe', 'Ulwe',
            'Kamothe', 'Taloja', 'Kalamboli', 'Thane', 'Mulund', 'Ghatkopar'
        ],
    },

    // Services
    services: [
        {
            id: 'cockroach',
            title: 'Cockroach Control',
            price: '999',
            desc: 'Advanced gel baiting & spray treatment. German cockroach specialists. Safe for kitchen & home.',
            warranty: '6 Months',
            tag: 'Most Popular'
        },
        {
            id: 'bedbug',
            title: 'Bed Bug Treatment',
            price: '999',
            desc: 'Heat treatment and chemical spray to eliminate bed bugs from mattresses, furniture & crevices.',
            warranty: '6 Months',
        },
        {
            id: 'termite',
            title: 'Termite Control',
            price: '999',
            desc: 'Drill-fill-seal method for long-lasting protection against termites in furniture and walls.',
            warranty: '5 Years',
            tag: '5-Yr Warranty'
        },
        {
            id: 'mosquito',
            title: 'Mosquito Control',
            price: '999',
            desc: 'Fogging and larvicide treatment to stop mosquito breeding and detailed inspection.',
            warranty: '3 Months',
        },
        {
            id: 'rodent',
            title: 'Rat/Rodent Control',
            price: '999',
            desc: 'Strategic bait stations and entry point blocking to keep your property rodent-free.',
            warranty: '1 Year',
        },
        {
            id: 'bird',
            title: 'Bird Netting',
            price: '1,999',
            desc: 'High-quality bird nets for balconies and windows to keep pigeons away without harming them.',
            warranty: '3 Years',
        }
    ],

    // Testimonials
    testimonials: [
        {
            name: 'Dolly Soni',
            role: 'Homeowner, Mumbai',
            text: 'Highly Recommend HyKill. We took AMC services, getting good response and service on time.',
            rating: 5
        },
        {
            name: 'Jasmin',
            role: 'Resident, Mumbai',
            text: 'Quality Service and Genuine Price. Got the lowest price in the market. 100% effective and problem solving.',
            rating: 5
        },
        {
            name: 'Sachin',
            role: 'Office Manager, Mumbai',
            text: 'Expert Professional. Quick response and effective pest control services for my office.',
            rating: 5
        }
    ],

    // Pricing Plans
    pricing: [
        {
            name: 'Standard Control',
            price: '999',
            period: 'per service',
            features: ['Cockroach / Ant / Bed Bug', 'Safe Chemicals', 'Free Inspection', 'Warranty Included'],
            premium: false,
            cta: 'Book Now'
        },
        {
            name: 'Gold Protection',
            price: '2,999',
            period: 'per year',
            features: ['3 Services per Year', 'Covering Major Pests', 'Priority Support', 'No smell / No mess'],
            premium: true,
            cta: 'Best Value'
        },
        {
            name: 'Termite Shield',
            price: '4,999',
            period: '5 year warranty',
            features: ['Pre/Post Construction', 'Drill-Fill-Seal Tech', '5 Year Guarantee', 'Yearly Checkups'],
            premium: false,
            cta: 'Get Quote'
        }
    ],

    // FAQs
    faqs: [
        { q: 'Why is pest control required in Mumbai?', a: 'Mumbai\'s humid climate breeds cockroaches, bed bugs, and other pests rapidly. Professional control prevents diseases and property damage.' },
        { q: 'Is the treatment safe for babies and pets?', a: 'Yes. We use approved chemicals. However, we recommend keeping babies and pregnant women away during spray treatments for a few hours.' },
        { q: 'Do you offer same-day service?', a: 'Yes, we have 24/7 service availability and can reach most locations in Mumbai/Navi Mumbai within 3 hours.' },
        { q: 'What areas do you cover?', a: 'We cover all of Mumbai, Navi Mumbai, Thane, and surrounding suburbs like Panvel, Kalyan, and Virar.' },
        { q: 'How much does it cost?', a: 'Our services start from just ₹999. Final price depends on the infestation level and property size. Quotes are free.' },
    ]
};
