const API='https://fakestoreapi.com';
async function request(path){const res=await fetch(`${API}${path}`);if(!res.ok)throw new Error('Unable to load data. Please try again.');return res.json()}
export const getProducts=()=>request('/products');
export const getProduct=id=>request(`/products/${id}`);
export const getCategories=()=>request('/products/categories');