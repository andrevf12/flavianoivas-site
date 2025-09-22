import { useRouter } from 'next/router';
import products from '../../data/products';
import ProductCard from '../../components/ProductCard';

const ProductDetail = () => {
    const router = useRouter();
    const { slug } = router.query;

    const product = products.find((item) => item.slug === slug);

    if (!product) {
        return <div>Produto não encontrado</div>;
    }

    return (
        <div className="container mx-auto p-4">
            <h1 className="text-2xl font-bold">{product.title}</h1>
            <img src={product.image} alt={product.title} className="w-full h-auto" />
            <p className="mt-4">{product.description}</p>
            <p className="mt-2 text-lg font-semibold">Preço: R${product.price}</p>
        </div>
    );
};

export default ProductDetail;