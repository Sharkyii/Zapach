import Head from 'next/head'
import Link from 'next/link'
import { GetServerSideProps } from 'next'
import { useState } from 'react'
import { fetchProductsFromSheet } from '../../utils/googleSheets'
import { Product, CATEGORY_TITLES, CATEGORY_SHEET_MAP, CategorySlug } from '../../types'
import ProductCard from '../../components/ProductCard'
import InquiryModal from '../../components/InquiryModal'

interface CategoryPageProps {
    products: Product[]
    categoryTitle: string
    categorySlug: CategorySlug
    error?: string
}

export default function CategoryPage({ products, categoryTitle, categorySlug, error }: CategoryPageProps) {
    const [selectedProduct, setSelectedProduct] = useState<Product | null>(null)
    const [isModalOpen, setIsModalOpen] = useState(false)

    const handleInquiry = (product: Product) => {
        setSelectedProduct(product)
        setIsModalOpen(true)
    }

    const closeModal = () => {
        setIsModalOpen(false)
        setSelectedProduct(null)
    }

    return (
        <>
            <Head>
                <title>{categoryTitle} | Zapach International</title>
                <meta name="description" content={`Browse our premium ${categoryTitle.toLowerCase()} collection. High-quality products from Zapach International.`} />
            </Head>

            {/* Hero Section */}
            <section className="min-h-[40vh] bg-[var(--primary)] flex flex-col justify-center items-center text-center text-white px-5" >


                <Link href="/category" className="relative z-10 text-emerald-200 hover:text-white mb-4 flex items-center gap-2 transition-colors group">
                    <svg className="w-4 h-4 group-hover:-translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                    </svg>
                    Back to Categories
                </Link>
                <h1 className="relative z-10 font-['Playfair_Display'] text-5xl md:text-6xl mb-4 drop-shadow-lg">{categoryTitle}</h1>
                <p className="relative z-10 max-w-xl text-emerald-100 text-lg">
                    Explore our premium range of {categoryTitle.toLowerCase()}.
                </p>
                {products.length > 0 && (
                    <p className="relative z-10 mt-4 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full text-sm">
                        {products.length} product{products.length !== 1 ? 's' : ''} available
                    </p>
                )}
            </section>

            {/* Products Grid */}
            <section className="section-padding bg-gradient-to-b from-gray-50 to-white min-h-[60vh]">
                <div className="max-w-7xl mx-auto">
                    {error ? (
                        <div className="text-center py-16">
                            <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                                <svg className="w-8 h-8 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                                </svg>
                            </div>
                            <p className="text-red-600 font-medium mb-2">{error}</p>
                            <p className="text-gray-500 text-sm">Please check if the Google Sheet is configured correctly.</p>
                        </div>
                    ) : products.length === 0 ? (
                        <div className="text-center py-16">
                            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                                <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
                                </svg>
                            </div>
                            <p className="text-gray-600 font-medium mb-2">No products available yet</p>
                            <p className="text-gray-400 text-sm">Products will appear here once added to the Google Sheet.</p>
                        </div>
                    ) : (
                        <div className="flex flex-col gap-8">
                            {products.map((product, idx) => (
                                <ProductCard
                                    key={`${product.name}-${idx}`}
                                    product={product}
                                    onInquiry={handleInquiry}
                                />
                            ))}
                        </div>
                    )}
                </div>
            </section>

            {/* CTA Section */}
            <section className="section-padding bg-gradient-to-r from-amber-50 to-emerald-50">
                <div className="max-w-4xl mx-auto text-center">
                    <h2 className="font-['Playfair_Display'] text-3xl md:text-4xl mb-4 text-gray-800">Need Custom Solutions?</h2>
                    <p className="text-gray-600 mb-8 text-lg">
                        Can't find what you're looking for? We specialize in creating custom formulations tailored to your specific needs.
                    </p>
                    <Link href="/contact-us" className="inline-flex items-center gap-2 bg-emerald-600 text-white px-8 py-4 rounded-xl font-bold hover:bg-emerald-700 transition-all shadow-lg hover:shadow-emerald-500/30 hover:-translate-y-1">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                        </svg>
                        Contact Our Experts
                    </Link>
                </div>
            </section>

            {/* Inquiry Modal */}
            <InquiryModal
                isOpen={isModalOpen}
                onClose={closeModal}
                product={selectedProduct}
                category={categorySlug}
            />
        </>
    )
}

export const getServerSideProps: GetServerSideProps<CategoryPageProps> = async (context) => {
    const slug = context.params?.slug as CategorySlug

    if (!slug || !CATEGORY_SHEET_MAP[slug]) {
        return {
            notFound: true,
        }
    }

    const categoryTitle = CATEGORY_TITLES[slug]
    const sheetName = CATEGORY_SHEET_MAP[slug]

    try {
        const products = await fetchProductsFromSheet(sheetName)
        return {
            props: {
                products,
                categoryTitle,
                categorySlug: slug,
            },
        }
    } catch (error) {
        console.error('Error fetching products:', error)
        return {
            props: {
                products: [],
                categoryTitle,
                categorySlug: slug,
                error: 'Failed to load products. Please try again later.',
            },
        }
    }
}
