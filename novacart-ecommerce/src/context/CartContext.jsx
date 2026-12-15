import {createContext,useContext,useEffect,useMemo,useState} from 'react';
const CartContext=createContext(null);const KEY='novacart-cart';
export function CartProvider({children}){
 const [cartItems,setCartItems]=useState(()=>{try{return JSON.parse(localStorage.getItem(KEY))||[]}catch{return []}});
 useEffect(()=>{localStorage.setItem(KEY,JSON.stringify(cartItems))},[cartItems]);
 const addToCart=product=>setCartItems(items=>{const found=items.find(x=>x.id===product.id);return found?items.map(x=>x.id===product.id?{...x,quantity:x.quantity+1}:x):[...items,{...product,quantity:1}]});
 const increase=id=>setCartItems(items=>items.map(x=>x.id===id?{...x,quantity:x.quantity+1}:x));
 const decrease=id=>setCartItems(items=>items.map(x=>x.id===id?{...x,quantity:x.quantity-1}:x).filter(x=>x.quantity>0));
 const removeFromCart=id=>setCartItems(items=>items.filter(x=>x.id!==id));
 const itemCount=cartItems.reduce((s,x)=>s+x.quantity,0);const total=cartItems.reduce((s,x)=>s+x.price*x.quantity,0);
 const value=useMemo(()=>({cartItems,addToCart,increase,decrease,removeFromCart,itemCount,total}),[cartItems,itemCount,total]);
 return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}
export function useCart(){const value=useContext(CartContext);if(!value)throw new Error('useCart must be inside CartProvider');return value}