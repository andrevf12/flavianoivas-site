import React from 'react';
import Link from 'next/link';

export default function ProductCard({ product }) {
  return (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden flex flex-col transition hover:scale-105 hover:shadow-2xl">
      <img src={product.image} alt={product.name} className="w-full h-80 object-cover transition duration-300 hover:scale-110" />
      <div className="p-6 flex-1 flex flex-col">
        <h3 className="font-semibold text-xl text-pink-700 mb-2">{product.name}</h3>
        <p className="text-gray-600 mb-4 flex-1">{product.description}</p>
        <Link href={`/vestidos/${product.slug}`}>
          <span className="inline-block bg-pink-700 text-white px-5 py-2 rounded-full font-medium hover:bg-pink-800 transition self-end">
            Ver detalhes
          </span>
        </Link>
      </div>
    </div>
  );
}