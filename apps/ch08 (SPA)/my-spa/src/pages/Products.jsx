import { Link } from 'react-router-dom';
import { useProducts } from '../hooks/useProducts.js';

const Products = () => {
    const products = useProducts();

    return (
        <>
            <h2>Learn about our products here.</h2>
            {products.map(product => (
                <p key={product.id}>
                    <Link to={`/products/${product.id}`}>
                        {product.name}
                    </Link>
                </p>
            ))}
        </>
    );
};

export default Products;
