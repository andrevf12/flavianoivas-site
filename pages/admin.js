import { useState } from "react";
import "@fontsource/montserrat";

export default function Admin() {
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState({
    name: "",
    description: "",
    price: "",
    image: null,
    imagePreview: ""
  });

  function handleChange(e) {
    const { name, value, files } = e.target;
    if (name === "image" && files[0]) {
      setForm({
        ...form,
        image: files[0],
        imagePreview: URL.createObjectURL(files[0])
      });
    } else {
      setForm({ ...form, [name]: value });
    }
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (!form.name || !form.description || !form.price || !form.image) return;
    setProducts([
      ...products,
      {
        name: form.name,
        description: form.description,
        price: form.price,
        imagePreview: form.imagePreview
      }
    ]);
    setForm({
      name: "",
      description: "",
      price: "",
      image: null,
      imagePreview: ""
    });
  }

  return (
    <main className="pt-24 pb-16 min-h-screen bg-gray-50">
      <div className="max-w-2xl mx-auto px-4">
        <h1 className="text-3xl font-bold text-pink-700 mb-8 text-center">Painel Administrativo</h1>
        <form className="bg-white p-6 rounded-lg shadow mb-8" onSubmit={handleSubmit}>
          <div className="mb-4">
            <label className="block font-medium mb-1">Nome do vestido</label>
            <input name="name" value={form.name} onChange={handleChange} className="w-full border rounded px-3 py-2" required />
          </div>
          <div className="mb-4">
            <label className="block font-medium mb-1">Descrição</label>
            <textarea name="description" value={form.description} onChange={handleChange} className="w-full border rounded px-3 py-2" required />
          </div>
          <div className="mb-4">
            <label className="block font-medium mb-1">Preço</label>
            <input name="price" type="number" value={form.price} onChange={handleChange} className="w-full border rounded px-3 py-2" required />
          </div>
          <div className="mb-4">
            <label className="block font-medium mb-1">Foto</label>
            <input name="image" type="file" accept="image/*" onChange={handleChange} className="w-full" required />
            {form.imagePreview && (
              <img src={form.imagePreview} alt="Preview" className="mt-2 h-32 object-cover rounded" />
            )}
          </div>
          <button type="submit" className="bg-pink-700 text-white px-6 py-2 rounded font-semibold hover:bg-pink-800 transition">
            Cadastrar vestido
          </button>
        </form>
        <h2 className="text-xl font-bold mb-4">Vestidos cadastrados</h2>
        <div className="grid gap-6">
          {products.map((prod, idx) => (
            <div key={idx} className="bg-white p-4 rounded shadow flex gap-4 items-center">
              <img src={prod.imagePreview} alt={prod.name} className="h-20 w-20 object-cover rounded" />
              <div>
                <div className="font-semibold text-pink-700">{prod.name}</div>
                <div className="text-gray-600">{prod.description}</div>
                <div className="text-gray-800 font-bold mt-1">R$ {prod.price}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}