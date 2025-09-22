import React from 'react';
import Link from 'next/link';

const Home = () => {
    return (
        <main className="pt-24">
            <section className="relative h-[60vh] flex items-center justify-center bg-gray-100">
                <img src="/banner.jpg" alt="Vestidos de Noiva" className="absolute inset-0 w-full h-full object-cover opacity-80" />
                <div className="relative z-10 text-center">
                    <h1 className="text-4xl md:text-6xl font-bold text-white drop-shadow-lg mb-6">Seu sonho começa aqui</h1>
                    <Link href="/vestidos">
                        <span className="inline-block bg-pink-700 text-white px-8 py-3 rounded-full font-semibold text-lg hover:bg-pink-800 transition">
                            Ver vestidos
                        </span>
                    </Link>
                </div>
            </section>
        </main>
    );
};

export default Home;