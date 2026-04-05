/* hard coded data for demo purposes; in a real app,
   hooks would be API calls */
const products = [
    {id: 1,  name: 'Duct Tape', 
        description: 'Strong and versatile adhesive tape.' },
    {id: 2, name: 'Chewing Gum', 
        description: 'Tasty and chewy treat for all occasions.' },
];

// hook to get all the products
export const useProducts = () => products;

// hook to get the specified product by id
export const useProduct = (id) => {
    return products.find(product => product.id === Number(id));
}