import Head from 'next/head'
import Link from 'next/link'
import { motion } from 'framer-motion'

export default function Home() {
    return (
        <>
            <Head>
                <title>Zapach International | Essential Oils & Fragrances</title>
            </Head>

            {/* HOME HERO */}
            <section id="home" className="min-h-[85vh] flex flex-col justify-center items-center text-center text-white px-5" style={{
                background: 'linear-gradient(rgba(6,78,59,.75),rgba(6,78,59,.75)), url("https://images.unsplash.com/photo-1608571423902-eed4a5ad8108") center/cover'
            }}>
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="font-['Playfair_Display'] text-5xl md:text-[3.4rem] mb-[10px]"
                >
                    Pure Nature, Precisely Crafted
                </motion.h2>
                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.2, duration: 0.8 }}
                    className="max-w-[950px] text-lg font-medium mt-5"
                >
                    Zapach International is one of the most eminent names in the market of Mahesana,
                    delivering premium-quality essential oils, oleoresins, flavours, and aroma solutions.
                </motion.p>
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.5 }}
                >
                    <Link href="/contact-us" className="cta-button mt-[30px]">
                        Get In Touch
                    </Link>
                </motion.div>
            </section>

            {/* ABOUT SUMMARY */}
            <section className="section-padding">
                <div className="section-title">
                    <h2>About Us</h2>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-[50px] items-center">
                    <img
                        src="https://images.unsplash.com/photo-1556228578-0d85b1a4d571?auto=format&fit=crop&q=80&w=800"
                        alt="Essential Oils Extraction"
                        className="rounded-2xl shadow-lg w-full h-[420px] object-cover"
                    />
                    <div className="space-y-4">
                        <p>
                            Zapach International is a Mahesana (Gujarat, India) based company operating since 2014.
                            Under the leadership of Mr. Hardik Kansagara, we specialize in manufacturing,
                            exporting, and supplying a diverse range of oils and aroma products.
                        </p>
                        <p>
                            Our products are hygienically processed under controlled conditions, ensuring
                            purity, safety, and extended shelf life. We also offer premium air freshener gels
                            and natural powders, serving a wide clientele across India and global markets.
                        </p>
                    </div>
                </div>
            </section>

            {/* EXPERTISE PREVIEW */}
            <section className="section-padding bg-[var(--light)]">
                <div className="section-title">
                    <h2>Our Expertise</h2>
                </div>

                <div className="expertise-grid">
                    {[
                        { title: "Essential Oils", slug: "essential-oils", img: "https://images.unsplash.com/photo-1602928321679-560bb453f190?auto=format&fit=crop&q=80&w=400" },
                        { title: "Flavours", slug: "flavours", img: "https://images.unsplash.com/photo-1550989460-0adf9ea622e2?auto=format&fit=crop&q=80&w=400" },
                        { title: "Oleoresins", slug: "oleoresins", img: "https://images.unsplash.com/photo-1532187863486-abf9bdad1b4c?auto=format&fit=crop&q=80&w=400" },
                        { title: "Fragrances", slug: "fragrances", img: "https://images.unsplash.com/photo-1541604193435-225878996233?auto=format&fit=crop&q=80&w=400" },
                        { title: "Aromatherapy Oils", slug: "essential-oils", img: "https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?auto=format&fit=crop&q=80&w=400" },
                        { title: "Carrier Oils", slug: "carrier-oils", img: "https://images.unsplash.com/photo-1611080626919-7cf5a9caab53?auto=format&fit=crop&q=80&w=400" }
                    ].map((cat, idx) => (
                        <Link href={`/categories/${cat.slug}`} className="expertise-card group" key={idx}>
                            <div className="expertise-inner">
                                <div className="expertise-face front border border-gray-100 flex flex-col items-center justify-center">
                                    <h3 className="text-xl text-[var(--primary)] mb-2">{cat.title}</h3>
                                    <span className="text-[var(--secondary)] text-sm font-bold">View Products →</span>
                                </div>
                                <div className="expertise-face back text-center p-0 overflow-hidden" style={{
                                    background: `linear-gradient(rgba(6,78,59,.85),rgba(6,78,59,.85)), url("${cat.img}") center/cover`
                                }}>
                                    <p className="px-4 font-bold text-white text-lg">Premium {cat.title} Solutions</p>
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>
                <div className="text-center mt-10">
                    <Link href="/category" className="text-[var(--primary)] font-bold border-b-2 border-[var(--primary)] pb-1 hover:text-[var(--secondary)] hover:border-[var(--secondary)] transition-all">
                        View All Categories
                    </Link>
                </div>
            </section>

            {/* TEAM/OFFER */}
            <section className="section-padding">
                <div className="section-title"><h2>What We Offer</h2></div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
                    <div className="text-center group">
                        <div className="overflow-hidden rounded-2xl shadow-md mb-5 h-[240px]">
                            <img
                                src="https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&q=80&w=800"
                                alt="Our Mentor"
                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                            />
                        </div>
                        <h3 className="text-xl mb-3 text-[var(--primary)]">Our Mentor</h3>
                        <p className="text-sm text-gray-600">Founded under the vision of Mr. Hardik Kansagara, guiding excellence since 2014.</p>
                    </div>
                    <div className="text-center group">
                        <div className="overflow-hidden rounded-2xl shadow-md mb-5 h-[240px]">
                            <img
                                src="https://images.unsplash.com/photo-1566576721346-d4a3b4eaeb55?auto=format&fit=crop&q=80&w=800"
                                alt="Packaging"
                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                            />
                        </div>
                        <h3 className="text-xl mb-3 text-[var(--primary)]">Packaging</h3>
                        <p className="text-sm text-gray-600">Advanced packaging ensuring long-term integrity and product safety.</p>
                    </div>
                    <div className="text-center group">
                        <div className="overflow-hidden rounded-2xl shadow-md mb-5 h-[240px]">
                            <img
                                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=800"
                                alt="Team Work"
                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                            />
                        </div>
                        <h3 className="text-xl mb-3 text-[var(--primary)]">Team Work</h3>
                        <p className="text-sm text-gray-600">Experienced professionals committed to quality and timely delivery.</p>
                    </div>
                </div>
            </section>
        </>
    )
}
