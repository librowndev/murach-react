import { useParams } from "react-router-dom";
import { useProduct } from "../hooks/useProducts.js";
import TitleUpdater from "../components/TitleUpdater.jsx";

const Product = ({ titleTemplate = "" }) => {
    // use URL id parameter to retrieve product info
    const { id } = useParams();
    const product = useProduct(id);

    // get dynamic title for selected product
    const name = product ? product.name : 'Product Not Found';
    const title = titleTemplate.replace(':placeholder', name);

    return (
        <TitleUpdater title={title}>
            {product ? (
                <>
                    <h2>{product.name}</h2>
                    <p>{product.description}</p>
                </>
            ) : (
                <h2>Product {id} not found</h2>
            )}
        </TitleUpdater>
    );
};

export default Product;