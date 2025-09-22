import React from 'react';
import products from '../../data/products';
import ProductCard from '../../components/ProductCard';

export default function Vestidos() {
  return (
    <main className="pt-28 pb-20 bg-gradient-to-br from-pink-50 via-white to-pink-100 min-h-screen">
      <div className="max-w-7xl mx-auto px-4">
        <h1 className="text-4xl md:text-5xl font-extrabold text-pink-700 mb-10 text-center drop-shadow-lg tracking-tight">
          Vestidos de Noiva
        </h1>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-12 animate-fade-in">
          {products.map(product => (
            <ProductCard
              key={product.slug || product.id}
              product={{
                name: product.name || product.title,
                description: product.description,
                image: product.image || product.imageUrl,
                slug: product.slug || product.id
              }}
            />
          ))}
        </div>
      </div>
    </main>
  );
}

// Adicione esta animação ao seu globals.css:
/*
@keyframes fade-in {
  from { opacity: 0; transform: translateY(30px);}
  to { opacity: 1; transform: translateY(0);}
}
.animate-fade-in {
  animation: fade-in 0.8s ease;
}
*/