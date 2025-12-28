import Link from 'next/link'

export default function Footer() {
    return (
        <footer id="contact" className="bg-[var(--primary)] text-white pt-[70px] px-[8%] pb-[25px]">
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-12">
                <div className="col-span-1 sm:col-span-2 md:col-span-1">
                    <h3 className="font-['Playfair_Display'] mb-6 text-2xl text-[var(--secondary)]">Zapach International</h3>
                    <p className="opacity-80 leading-relaxed max-w-sm">
                        One of India's most eminent names in premium essential oils, oleoresins, and fragrance solutions since 2014. Committed to purity and precision.
                    </p>
                </div>

                <div>
                    <h3 className="font-['Playfair_Display'] mb-6 text-xl">Quick Links</h3>
                    <ul className="space-y-3 p-0 list-none">
                        <li><Link href="/" className="text-white/80 hover:text-[var(--secondary)] transition-colors">Home</Link></li>
                        <li><Link href="/about-us" className="text-white/80 hover:text-[var(--secondary)] transition-colors">About Us</Link></li>
                        <li><Link href="/category" className="text-white/80 hover:text-[var(--secondary)] transition-colors">All Categories</Link></li>
                        <li><Link href="/contact-us" className="text-white/80 hover:text-[var(--secondary)] transition-colors">Contact Us</Link></li>
                    </ul>
                </div>

                <div>
                    <h3 className="font-['Playfair_Display'] mb-6 text-xl">Categories</h3>
                    <ul className="space-y-3 p-0 list-none">
                        <li><Link href="/categories/essential-oils" className="text-white/80 hover:text-[var(--secondary)] transition-colors">Essential Oils</Link></li>
                        <li><Link href="/categories/flavours" className="text-white/80 hover:text-[var(--secondary)] transition-colors">Flavours</Link></li>
                        <li><Link href="/categories/fragrances" className="text-white/80 hover:text-[var(--secondary)] transition-colors">Fragrances</Link></li>
                        <li><Link href="/categories/oleoresins" className="text-white/80 hover:text-[var(--secondary)] transition-colors">Oleoresins</Link></li>
                    </ul>
                </div>

                <div>
                    <h3 className="font-['Playfair_Display'] mb-6 text-xl">Get In Touch</h3>
                    <div className="space-y-4 text-white/80 text-sm">
                        <p className="flex items-start gap-3">
                            <span className="text-[var(--secondary)]">📍</span>
                            Gate No 2, 21/A, GIDC Budasan, Ta Kadi, Mahesana, Gujarat, India
                        </p>
                        <p className="flex items-center gap-3">
                            <span className="text-[var(--secondary)]">📞</span>
                            +91 9978264123, +91 9925013037
                        </p>
                        <p className="flex items-center gap-3">
                            <span className="text-[var(--secondary)]">✉️</span>
                            zapachinternational@yahoo.com
                        </p>
                    </div>
                </div>
            </div>

            <div className="text-center border-t border-white/15 mt-10 pt-[15px] text-[0.9rem]">
                © {new Date().getFullYear()} Zapach International. All rights reserved.
            </div>
        </footer>
    )
}
