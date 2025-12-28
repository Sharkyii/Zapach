import { useState, useEffect } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/router'
import { clsx } from 'clsx'
import { Menu, X } from 'lucide-react'
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion'

const navigation = [
    { name: 'Home', href: '/' },
    { name: 'About Us', href: '/about-us' },
    { name: 'Category', href: '/category' },
    { name: 'Contact Us', href: '/contact-us' },
]

export default function Header() {
    const router = useRouter()
    const [isMenuOpen, setIsMenuOpen] = useState(false)
    const [isScrolled, setIsScrolled] = useState(false)

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50)
        }
        window.addEventListener('scroll', handleScroll)
        return () => window.removeEventListener('scroll', handleScroll)
    }, [])

    return (
        <div className="fixed top-0 left-0 right-0 z-[1000] flex justify-center p-4 transition-all duration-500 pointer-events-none">
            <motion.header
                initial={false}
                animate={{
                    width: isScrolled ? '90%' : '100%',
                    maxWidth: isScrolled ? '1200px' : '100%',
                    borderRadius: isScrolled ? '100px' : '0px',
                    backgroundColor: isScrolled ? 'rgba(6, 78, 59, 0.85)' : 'rgba(6, 78, 59, 1)',
                    backdropFilter: isScrolled ? 'blur(12px)' : 'none',
                    y: isScrolled ? 10 : 0,
                    boxShadow: isScrolled ? '0 10px 30px rgba(0,0,0,0.2)' : '0 4px 12px rgba(0,0,0,0.1)'
                }}
                className="pointer-events-auto py-2 px-[4%] md:px-[3%] flex justify-between items-center transition-all duration-500 border border-white/10"
            >
                <div className="logo cursor-pointer group">
                    <Link href="/">
                        <div className="flex items-center gap-2 md:gap-3">
                            <div className="bg-white/15 p-1 rounded-full backdrop-blur-sm transition-all duration-300 group-hover:bg-white/25 overflow-hidden">
                                <img
                                    src="/Untitled design.png"
                                    alt="Zapach Logo"
                                    className="h-7 md:h-10 w-auto object-contain rounded-full transition-transform duration-300 group-hover:scale-110"
                                />
                            </div>
                            <h1 className="m-0 font-['Playfair_Display'] text-[var(--secondary)] text-[11px] sm:text-sm md:text-lg font-bold tracking-[0.15em] sm:tracking-widest uppercase truncate max-w-[140px] sm:max-w-none">
                                ZAPACH INTERNATIONAL
                            </h1>
                        </div>
                    </Link>
                </div>

                {/* Desktop Navigation */}
                <nav className="hidden md:flex items-center">
                    {navigation.map((item) => (
                        <Link
                            key={item.name}
                            href={item.href}
                            className={clsx(
                                'ml-6 text-sm no-underline font-semibold transition-all duration-300 relative group',
                                router.pathname === item.href ? 'text-[var(--secondary)]' : 'text-white/90 hover:text-white'
                            )}
                        >
                            {item.name}
                            <span className={clsx(
                                "absolute -bottom-1 left-0 h-0.5 bg-[var(--secondary)] transition-all duration-300",
                                router.pathname === item.href ? "w-full" : "w-0 group-hover:w-full"
                            )} />
                        </Link>
                    ))}
                </nav>

                {/* Mobile Menu Toggle */}
                <button
                    className="md:hidden text-white p-2 hover:bg-white/10 rounded-full transition-colors"
                    onClick={() => setIsMenuOpen(!isMenuOpen)}
                    aria-label="Toggle menu"
                >
                    {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
                </button>

                {/* Mobile Navigation Drawer */}
                <AnimatePresence>
                    {isMenuOpen && (
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95, y: -20 }}
                            animate={{ opacity: 1, scale: 1, y: 10 }}
                            exit={{ opacity: 0, scale: 0.95, y: -20 }}
                            className="absolute top-full left-0 right-0 mt-2 bg-emerald-900 border border-white/20 rounded-3xl md:hidden overflow-hidden shadow-2xl mx-4 z-[2000]"
                        >
                            <nav className="flex flex-col p-6 space-y-4">
                                {navigation.map((item) => (
                                    <Link
                                        key={item.name}
                                        href={item.href}
                                        onClick={() => setIsMenuOpen(false)}
                                        className={clsx(
                                            'text-lg font-semibold transition-colors flex items-center justify-between py-2 px-3 rounded-xl hover:bg-white/10',
                                            router.pathname === item.href ? 'text-[var(--secondary)] bg-white/5' : 'text-white'
                                        )}
                                    >
                                        {item.name}
                                        {router.pathname === item.href && (
                                            <div className="w-1.5 h-1.5 rounded-full bg-[var(--secondary)] shadow-[0_0_8px_var(--secondary)]" />
                                        )}
                                    </Link>
                                ))}
                            </nav>
                        </motion.div>
                    )}
                </AnimatePresence>
            </motion.header>
        </div>
    )
}
