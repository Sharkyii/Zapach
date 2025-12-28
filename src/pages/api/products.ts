import { NextApiRequest, NextApiResponse } from 'next';
import { fetchProductsFromSheet } from '../../utils/googleSheets';
import { CATEGORY_SHEET_MAP, CategorySlug, Product } from '../../types';

export default async function handler(
    req: NextApiRequest,
    res: NextApiResponse<Product[] | { error: string }>
) {
    if (req.method !== 'GET') {
        return res.status(405).json({ error: 'Method not allowed' });
    }

    const { category } = req.query;

    if (!category || typeof category !== 'string') {
        return res.status(400).json({ error: 'Category parameter is required' });
    }

    const categorySlug = category as CategorySlug;
    const sheetName = CATEGORY_SHEET_MAP[categorySlug];

    if (!sheetName) {
        return res.status(400).json({ error: 'Invalid category' });
    }

    try {
        const products = await fetchProductsFromSheet(sheetName);
        res.status(200).json(products);
    } catch (error) {
        console.error('Error fetching products:', error);
        res.status(500).json({ error: 'Failed to fetch products' });
    }
}
