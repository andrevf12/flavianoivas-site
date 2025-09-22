import React from 'react';

const Sobre = () => {
    return (
        <div className="container mx-auto p-4">
            <h1 className="text-4xl font-bold mb-4">Sobre o Ateliê Flávia Vasco</h1>
            <p className="mb-4">
                O Ateliê Flávia Vasco é um espaço dedicado à criação de vestidos únicos e personalizados, 
                refletindo a essência e o estilo de cada cliente. Com uma paixão por moda e design, 
                Flávia Vasco traz anos de experiência e um olhar atento aos detalhes em cada peça que cria.
            </p>
            <h2 className="text-2xl font-semibold mb-2">Nossa Missão</h2>
            <p className="mb-4">
                Nossa missão é proporcionar uma experiência de compra excepcional, onde cada cliente se sinta 
                especial e valorizado. Trabalhamos com materiais de alta qualidade e técnicas de costura 
                refinadas para garantir que cada vestido seja uma obra-prima.
            </p>
            <h2 className="text-2xl font-semibold mb-2">Nossos Serviços</h2>
            <ul className="list-disc list-inside mb-4">
                <li>Vestidos sob medida</li>
                <li>Consultoria de estilo</li>
                <li>Alterações e ajustes</li>
            </ul>
            <p>
                Venha nos visitar e descubra como podemos transformar suas ideias em realidade!
            </p>
        </div>
    );
};

export default Sobre;