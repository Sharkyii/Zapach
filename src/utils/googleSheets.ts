// Google Sheets utility functions
import { Product } from '../types';

const SHEET_ID = process.env.NEXT_PUBLIC_GOOGLE_SHEET_ID || '';

/**
 * Fetches products from a specific sheet tab in the Google Sheet
 * Uses public CSV export URL (sheet must be publicly viewable)
 */
export async function fetchProductsFromSheet(sheetName: string): Promise<Product[]> {
    if (!SHEET_ID) {
        console.warn('Google Sheet ID not configured');
        return [];
    }

    try {
        // Google Sheets public CSV export URL
        const url = `https://docs.google.com/spreadsheets/d/${SHEET_ID}/gviz/tq?tqx=out:csv&sheet=${encodeURIComponent(sheetName)}`;

        const response = await fetch(url);

        if (!response.ok) {
            throw new Error(`Failed to fetch sheet: ${response.statusText}`);
        }

        const csvText = await response.text();
        return parseCSVToProducts(csvText);
    } catch (error) {
        console.error(`Error fetching products from sheet ${sheetName}:`, error);
        return [];
    }
}

/**
 * Parses CSV text into Product array
 * Expected columns: Product Name, Price, Currency, Unit, CAS No, Features, Product Type, Purity, Shelf Life, Delivery Time, Image URL, Safe To Use, Available
 */
function parseCSVToProducts(csvText: string): Product[] {
    const lines = csvText.split('\n').filter(line => line.trim());

    if (lines.length <= 1) {
        return []; // Only header or empty
    }

    const products: Product[] = [];

    // Skip header row (index 0)
    for (let i = 1; i < lines.length; i++) {
        const values = parseCSVLine(lines[i]);

        if (values.length < 13) continue; // Skip incomplete rows

        const product: Product = {
            name: cleanValue(values[0]),
            price: parseFloat(cleanValue(values[1])) || 0,
            currency: cleanValue(values[2]) || 'INR',
            unit: cleanValue(values[3]) || 'Kilograms',
            casNo: cleanValue(values[4]),
            features: cleanValue(values[5]).split(';').map(f => f.trim()).filter(Boolean),
            productType: cleanValue(values[6]),
            purity: cleanValue(values[7]),
            shelfLife: cleanValue(values[8]),
            deliveryTime: cleanValue(values[9]),
            imageUrl: formatImageUrl(cleanValue(values[10])),
            safeToUse: cleanValue(values[11]).toLowerCase() === 'yes',
            available: cleanValue(values[12]).toLowerCase() === 'yes',
        };

        if (product.name) {
            products.push(product);
        }
    }

    return products;
}

/**
 * Formats image URL to handle Google Drive sharing links
 */
function formatImageUrl(url: string): string {
    if (!url) return '';

    // Handle Google Drive sharing links
    const driveMatch = url.match(/\/(?:d|file\/d|open\?id=)\/([a-zA-Z0-9_-]+)/);
    if (driveMatch && driveMatch[1]) {
        return `https://lh3.googleusercontent.com/u/0/d/${driveMatch[1]}`;
    }

    return url;
}

/**
 * Parses a single CSV line, handling quoted values
 */
function parseCSVLine(line: string): string[] {
    const result: string[] = [];
    let current = '';
    let inQuotes = false;

    for (let i = 0; i < line.length; i++) {
        const char = line[i];

        if (char === '"') {
            if (inQuotes && line[i + 1] === '"') {
                current += '"';
                i++;
            } else {
                inQuotes = !inQuotes;
            }
        } else if (char === ',' && !inQuotes) {
            result.push(current);
            current = '';
        } else {
            current += char;
        }
    }

    result.push(current);
    return result;
}

/**
 * Removes surrounding quotes and trims whitespace
 */
function cleanValue(value: string): string {
    if (!value) return '';
    return value.replace(/^["']|["']$/g, '').trim();
}
