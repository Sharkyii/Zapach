import { Product } from '../types'
import { useState } from 'react'

interface ProductCardProps {
    product: Product
    onInquiry: (product: Product) => void
}

export default function ProductCard({ product, onInquiry }: ProductCardProps) {
    const [imageLoaded, setImageLoaded] = useState(false)
    const [imageError, setImageError] = useState(false)

    return (
        <div className="
            group
            min-h-[42vh]
            rounded-3xl
            overflow-hidden
            bg-white/10
            backdrop-blur-xl
            border border-white/20
            shadow-xl
            hover:shadow-2xl
            transition-all duration-500
            flex flex-col
        ">
            {/* Image Section */}
            <div className="relative h-64 overflow-hidden">
                {!imageError && product.imageUrl ? (
                    <>
                        {!imageLoaded && (
                            <div className="absolute inset-0 flex items-center justify-center">
                                <div className="w-10 h-10 border-2 border-emerald-400/40 border-t-emerald-500 rounded-full animate-spin" />
                            </div>
                        )}
                        <img
                            src={product.imageUrl}
                            alt={product.name}
                            className={`w-full h-full object-cover transition-all duration-700 group-hover:scale-110 ${imageLoaded ? 'opacity-100' : 'opacity-0'
                                }`}
                            onLoad={() => setImageLoaded(true)}
                            onError={() => setImageError(true)}
                        />
                    </>
                ) : (
                    <div className="w-full h-full flex items-center justify-center bg-white/20 backdrop-blur-md">
                        <span className="text-sm text-gray-300 tracking-wide">
                            Image unavailable
                        </span>
                    </div>
                )}

                {/* Glass overlay */}
                <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                {/* Safe badge */}
                {product.safeToUse && (
                    <div className="absolute top-4 left-4">
                        <span className="px-3 py-1 text-xs font-semibold rounded-full bg-white/30 backdrop-blur-md text-white border border-white/30">
                            Safe to Use
                        </span>
                    </div>
                )}

                {/* Availability */}
                <div className="absolute top-4 right-4">
                    <span
                        className={`px-3 py-1 text-xs font-semibold rounded-full backdrop-blur-md border ${product.available
                                ? 'bg-emerald-500/30 text-white border-emerald-400/40'
                                : 'bg-black/40 text-gray-300 border-white/20'
                            }`}
                    >
                        {product.available ? 'In Stock' : 'Out of Stock'}
                    </span>
                </div>

                {/* Product Type */}
                <div className="absolute bottom-4 left-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                    <span className="inline-block px-3 py-1 text-xs font-medium rounded-full bg-white/40 backdrop-blur-md text-gray-900">
                        {product.productType}
                    </span>
                </div>
            </div>

            {/* Content */}
            <div className="flex flex-col flex-1 p-6 bg-white/70 backdrop-blur-xl">
                <h3 className="text-lg font-semibold text-gray-900 mb-1 line-clamp-2">
                    {product.name}
                </h3>

                <div className="flex items-end gap-2 mb-4">
                    <span className="text-2xl font-bold text-emerald-600">
                        ₹{product.price.toLocaleString()}
                    </span>
                    <span className="text-sm text-gray-500">/{product.unit}</span>
                </div>

                {/* Features */}
                {product.features.length > 0 && (
                    <div className="flex flex-wrap gap-2 mb-4">
                        {product.features.slice(0, 3).map((feature, idx) => (
                            <span
                                key={idx}
                                className="text-xs px-3 py-1 rounded-full bg-white/60 border border-gray-200 text-gray-700"
                            >
                                {feature}
                            </span>
                        ))}
                    </div>
                )}

                {/* Specs */}
                <div className="grid grid-cols-2 gap-3 text-center text-sm text-gray-700 border-y border-gray-200 py-4 mb-5">
                    <div>
                        <p className="text-xs text-gray-400 uppercase">Purity</p>
                        <p className="font-semibold">{product.purity}</p>
                    </div>
                    <div>
                        <p className="text-xs text-gray-400 uppercase">Shelf Life</p>
                        <p className="font-semibold">{product.shelfLife}</p>
                    </div>
                    <div>
                        <p className="text-xs text-gray-400 uppercase">CAS No</p>
                        <p className="font-mono text-xs">{product.casNo || 'N/A'}</p>
                    </div>
                    <div>
                        <p className="text-xs text-gray-400 uppercase">Delivery</p>
                        <p className="font-semibold text-emerald-600">{product.deliveryTime}</p>
                    </div>
                </div>

                {/* CTA */}
                <button
                    onClick={() => onInquiry(product)}
                    disabled={!product.available}
                    className={`w-full py-3 rounded-xl text-sm font-semibold tracking-wide transition-all duration-300 ${product.available
                            ? 'bg-emerald-600/90 text-white hover:bg-emerald-700 shadow-md hover:shadow-lg'
                            : 'bg-gray-200 text-gray-400 cursor-not-allowed'
                        }`}
                >
                    {product.available ? 'Send Inquiry' : 'Unavailable'}
                </button>
            </div>
        </div>
    )
}
