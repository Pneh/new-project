import React from 'react';
import { Server } from 'lucide-react';

const ProductCard = ({ configurations }) => {
    // Extract products from CPEs. This can be complex, we'll try to simplify.
    // CPE format: cpe:2.3:part:vendor:product:version:...

    const getProducts = () => {
        if (!configurations) return [];
        const products = new Set();

        configurations.forEach(config => {
            config.nodes?.forEach(node => {
                node.cpeMatch?.forEach(match => {
                    const cpe = match.criteria;
                    const parts = cpe.split(':');
                    if (parts.length >= 5) {
                        products.add(`${parts[3]} ${parts[4]}`); // Vendor Product
                    }
                });
            });
        });

        return Array.from(products).slice(0, 5); // Limit to 5
    };

    const products = getProducts();

    if (products.length === 0) return null;

    return (
        <div className="card">
            <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
                <Server size={20} className="text-secondary" />
                Affected Products
            </h3>
            <div className="flex flex-col gap-2">
                {products.map((p, i) => (
                    <div key={i} className="flex items-center gap-2 text-sm text-secondary">
                        <div style={{ width: 6, height: 6, borderRadius: '50%', backgroundColor: 'var(--accent-primary)' }} />
                        {p}
                    </div>
                ))}
                {products.length === 5 && (
                    <div className="text-xs text-secondary mt-2">+ more</div>
                )}
            </div>
        </div>
    );
};

export default ProductCard;
