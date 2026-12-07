import Container from "../layout/Container";

const projects = [
    {
        title: "DonkiCom",
        description:
            "A free platform for discovering indie films and series, with hidden analytics that give filmmakers real insight into their audience.",
        url: "https://www.figma.com/design/dLHhYg2rneDUbzP4L0UhgX/Donkicom?node-id=90-3699",
        image: "/projects/donkicom.png",
        cta: "View Design →",
        tags: ["Product Design", "UI/UX", "Figma"],
    },
    {
        title: "Ollo",
        description:
            "A pay-link platform for independent sellers on Instagram, WhatsApp and TikTok: one pay page, simple checkout and order management. Landing page, seller dashboard, storefront and admin designed.",
        url: "https://www.figma.com/design/EhExsqLsFyHFUp6PNMwCzb/?node-id=45-4334",
        image: "/projects/ollo.jpg",
        cta: "View Design →",
        tags: ["Product Design", "UI/UX", "Figma"],
    },
    {
        title: "HappiGo Commute",
        description:
            "A Cape Town commuter PWA for rider pickups, live pickup progress and monthly passes, with driver, admin and employer screens.",
        url: "https://www.figma.com/design/a6KslA9vyLTiAaO7YrUOjC/?node-id=5-185",
        image: "/projects/happigo-commute.jpg",
        cta: "View Design →",
        tags: ["Mobile App", "UI/UX", "Figma"],
    },
    {
        title: "Pebble",
        description:
            "A marketplace for booking local service providers, with discovery, provider profiles, booking flow, and provider and admin dashboards.",
        url: "https://www.figma.com/design/NBBCtxe55M7ixcocLwpnqj/?node-id=19-2",
        image: "/projects/pebble.jpg",
        cta: "View Design →",
        tags: ["Marketplace", "UI/UX", "Figma"],
    },
    {
        title: "Baskit",
        description:
            "A grocery price-comparison and delivery platform: browse and compare retailers, basket, checkout and order tracking.",
        url: "https://www.figma.com/design/eNWnHwFcR7Z4mj9hirFOMe/?node-id=43-5",
        image: "/projects/baskit.jpg",
        cta: "View Design →",
        tags: ["E-commerce", "UI/UX", "Figma"],
    },
    {
        title: "Two Men and a Truck",
        description:
            "A website redesign for a Johannesburg and Cape Town moving company, built around instant online quotes, with desktop and mobile layouts.",
        url: "https://www.figma.com/design/37JQIfciWSxs5SQOL8Z1Ti/?node-id=11-2",
        image: "/projects/tmt.jpg",
        cta: "View Design →",
        tags: ["Redesign", "Web Design", "Figma"],
    },
    {
        title: "KhazimlaQhawe",
        description:
            "An event hire website for decor, furniture and catering equipment, with a catalogue, quote request and service pages.",
        url: "https://www.figma.com/design/Yb7MXf5os2pLa5B4re7VwS/?node-id=2-14",
        image: "/projects/khazimla.jpg",
        cta: "View Design →",
        tags: ["Event Hire", "Web Design", "Figma"],
    },
    {
        title: "Inevita",
        description:
            "A website and admin panel for a creative studio covering brand strategy, video, social content and motion design.",
        url: "https://www.figma.com/design/ugfZ9mCrRTc1cJg08gzg2F/?node-id=15-123",
        image: "/projects/inevita.jpg",
        cta: "View Design →",
        tags: ["Creative Studio", "Web Design", "Figma"],
    },
    {
        title: "TopDeck",
        description:
            "A beauty service booking platform designed to help clients discover, book, and manage appointments with ease.",
        url: "https://topdek.co.za/",
        tags: ["UI/UX", "Development", "Strategy"],
    },
    {
        title: "GSeason",
        description:
            "A full-stack web application focused on performance, usability, and a seamless customer experience.",
        url: "https://gseason-fullstack.vercel.app/",
        tags: ["Full Stack", "UI/UX", "Development"],
    },
    {
        title: "Just BLK",
        description:
            "A modern full-stack platform designed with scalability, clean architecture, and intuitive user flows.",
        url: "https://www.justblk.co.za/",
        tags: ["Full Stack", "Web Design", "Development"],
    },
    {
        title: "Izzy Burger",
        description:
            "A restaurant website crafted to showcase products, drive engagement, and increase customer conversions.",
        url: "https://izzy-burger.vercel.app/",
        tags: ["Restaurant", "Web Design", "Development"],
    },
    {
        title: "Vril Couture",
        description:
            "A modern streetwear fashion website showcasing collections, new arrivals, and urban-inspired clothing with a clean e-commerce experience.",
        url: "https://www.vrilcouture.co.za/",
        tags: ["Fashion", "E-commerce", "Web Design"]
    },
    {
        title: "Cotton Closet",
        description:
            "A stylish clothing brand website focused on showcasing fashion collections, product variants, and an elegant shopping experience.",
        url: "https://cotton-closet.vercel.app/",
        tags: ["Fashion", "E-commerce", "Branding"]
    },
    {
        title: "Dentist Website",
        description:
            "A professional dental clinic website designed to present services, build trust, and help patients book appointments easily.",
        url: "https://dentist-website-taupe.vercel.app/",
        tags: ["Healthcare", "Web Design", "Appointment System"]
    },
    {
        title: "Kota Vibe",
        description:
            "A food and restaurant-themed website designed to showcase menu items, drive engagement, and promote local food culture.",
        url: "https://kota-vibe.vercel.app/",
        tags: ["Restaurant", "Food", "Web Design"]
    },
    {
        title: "Nolz Three",
        description:
            "A creative portfolio-style website built to showcase projects, design work, and digital experiences in a minimal layout.",
        url: "https://nolz-three.vercel.app/",
        tags: ["Portfolio", "Creative", "Web Design"]
    },
    {
        title: "Because We Said So",
        description:
            "A podcast website built to showcase episodes, grow community engagement, and give listeners a home to follow the show across platforms.",
        url: "https://bwss-dun.vercel.app/",
        tags: ["Podcast", "Media", "Web Design"]
    },
    {
        title: "Eleve Studios",
        description:
            "A modern fashion brand website showcasing collections and products with a clean e-commerce experience.",
        url: "https://eleve-studios.vercel.app/",
        tags: ["Fashion", "E-commerce", "Web Design"]
    },
    {
        title: "Liya M",
        description:
            "The official artist website for DJ Liya M, built to showcase her sound, upcoming shows, and connect with fans.",
        url: "https://liya-m.vercel.app/",
        tags: ["Music", "Artist Website", "Web Design"]
    },
    {
        title: "Roji Wear",
        description:
            "A streetwear label site built in the back alleys — unisex hoodies, tees, and outerwear presented through a clean e-commerce experience.",
        url: "https://roji-wear.vercel.app/",
        tags: ["Fashion", "E-commerce", "Web Design"]
    },
    {
        title: "Giant Hyper",
        description:
            "A South African hypermarket platform for retail and wholesale, covering everyday groceries, bulk pricing, and business accounts.",
        url: "https://giant-hyper-digital.vercel.app/",
        tags: ["E-commerce", "Retail", "Full Stack"]
    },
    {
        title: "PC Revival",
        description:
            "A device marketplace built for browsing devices, trade-ins, and order tracking with a clean, modern storefront experience.",
        url: "https://pc-revival.vercel.app/",
        tags: ["E-commerce", "Tech", "Web Design"]
    },
    {
        title: "A1 Productions",
        description:
            "A production company website built to showcase services and work, and help clients connect with the team with ease.",
        url: "https://a1production-two.vercel.app/",
        tags: ["Media", "Web Design", "Branding"]
    }
];

export default function WorkSection() {
    return (
        <section id="work" className="py-32">
            <Container>

                <div className="mb-20">
                    <span className="text-lime-400 uppercase tracking-[0.2em] text-sm">
                        Selected Work
                    </span>

                    <h2 className="text-5xl font-bold mt-6">
                        Digital experiences that deliver results.
                    </h2>
                </div>

                <div className="grid lg:grid-cols-2 gap-10">

                    {projects.map((project) => (
                        <div
                            key={project.title}
                            className="rounded-3xl overflow-hidden border border-zinc-800 bg-zinc-950"
                        >
                            {/* Project Preview */}
                            <div className="h-[350px] md:h-[500px] overflow-hidden border-b border-zinc-800">
                                {project.image ? (
                                    <img
                                        src={project.image}
                                        alt={project.title}
                                        className="w-full h-full object-cover object-top"
                                    />
                                ) : (
                                    <iframe
                                        src={project.url}
                                        title={project.title}
                                        className="w-full h-full"
                                    />
                                )}
                            </div>

                            {/* Project Info */}
                            <div className="p-8">
                                <h3 className="text-3xl font-bold">
                                    {project.title}
                                </h3>

                                <p className="text-zinc-400 mt-4">
                                    {project.description}
                                </p>

                                <div className="flex flex-wrap gap-4 mt-8">
                                    {project.tags.map((tag) => (
                                        <span
                                            key={tag}
                                            className="text-lime-400"
                                        >
                                            {tag}
                                        </span>
                                    ))}
                                </div>

                                <a
                                    href={project.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-2 mt-8 px-6 py-3 rounded-full bg-lime-400 text-black font-medium hover:scale-105 transition"
                                >
                                    {project.cta || "Visit Website →"}
                                </a>
                            </div>
                        </div>
                    ))}

                </div>

            </Container>
        </section>
    );
}