// Product types for Google Sheets integration

export interface Product {
    name: string;
    price: number;
    currency: string;
    unit: string;
    casNo: string;
    features: string[];
    productType: string;
    purity: string;
    shelfLife: string;
    deliveryTime: string;
    imageUrl: string;
    safeToUse: boolean;
    available: boolean;
}

export interface Inquiry {
    category: string;
    productName: string;
    quantity: number;
    scale: 'grams' | 'kilograms' | 'liters' | 'milliliters';
    email: string;
    phone: string;
    additionalDetails: string;
    submittedAt: string;
}

export type CategorySlug =
    | 'essential-oils'
    | 'oleoresins'
    | 'flavours'
    | 'fragrances'
    | 'carrier-oils'
    | 'natural-powders';

export const CATEGORY_SHEET_MAP: Record<CategorySlug, string> = {
    'essential-oils': 'Essential_Oils',
    'oleoresins': 'Oleoresins',
    'flavours': 'Flavours',
    'fragrances': 'Fragrances',
    'carrier-oils': 'Carrier_Oils',
    'natural-powders': 'Natural_Powders',
};

export const CATEGORY_TITLES: Record<CategorySlug, string> = {
    'essential-oils': 'Essential Oils',
    'oleoresins': 'Oleoresins',
    'flavours': 'Flavours',
    'fragrances': 'Fragrances',
    'carrier-oils': 'Carrier Oils',
    'natural-powders': 'Natural Powders',
};
