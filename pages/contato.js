import React from 'react';

const Contato = () => {
    return (
        <div className="container mx-auto p-4">
            <h1 className="text-3xl font-bold mb-4">Contato</h1>
            <p className="mb-4">Para entrar em contato conosco, você pode usar as informações abaixo:</p>
            <h2 className="text-2xl font-semibold mb-2">Email</h2>
            <p className="mb-4">contato@atelieflaviavasco.com</p>
            <h2 className="text-2xl font-semibold mb-2">Telefone</h2>
            <p className="mb-4">(11) 1234-5678</p>
            <h2 className="text-2xl font-semibold mb-2">Endereço</h2>
            <p className="mb-4">Rua Exemplo, 123 - São Paulo, SP</p>
            <h2 className="text-2xl font-semibold mb-2">Formulário de Contato</h2>
            <form className="mb-4">
                <div className="mb-4">
                    <label className="block mb-2" htmlFor="name">Nome</label>
                    <input className="border rounded w-full py-2 px-3" type="text" id="name" required />
                </div>
                <div className="mb-4">
                    <label className="block mb-2" htmlFor="email">Email</label>
                    <input className="border rounded w-full py-2 px-3" type="email" id="email" required />
                </div>
                <div className="mb-4">
                    <label className="block mb-2" htmlFor="message">Mensagem</label>
                    <textarea className="border rounded w-full py-2 px-3" id="message" rows="4" required></textarea>
                </div>
                <button className="bg-blue-500 text-white py-2 px-4 rounded" type="submit">Enviar</button>
            </form>
        </div>
    );
};

export default Contato;