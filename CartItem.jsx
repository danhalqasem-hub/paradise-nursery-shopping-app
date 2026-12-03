import React,{useState} from 'react';
import {useDispatch,useSelector} from 'react-redux';
import {removeItem,updateQuantity,selectCartTotal,selectCartCount} from './CartSlice.jsx';
export default function CartItem({navigate}){
 const dispatch=useDispatch();const items=useSelector(state=>state.cart.items);const total=useSelector(selectCartTotal);const count=useSelector(selectCartCount);const [message,setMessage]=useState('');
 const money=amount=>`$${amount.toFixed(2)}`;
 return <main className="cart"><h1>Shopping Cart</h1><h2>Total Cart Amount: {money(total)}</h2><p>{count} items</p>{items.length===0&&<p>Your cart is empty.</p>}{items.map(item=><article key={item.id} className="cart-row"><img src={item.image} alt={item.name}/><div><h3>{item.name}</h3><p>Unit price: {money(item.price)}</p><p>Total cost: {money(item.price*item.quantity)}</p><div className="quantity"><button aria-label={`Decrease ${item.name} quantity`} onClick={()=>dispatch(updateQuantity({id:item.id,quantity:item.quantity-1}))}>−</button><span>{item.quantity}</span><button aria-label={`Increase ${item.name} quantity`} onClick={()=>dispatch(updateQuantity({id:item.id,quantity:item.quantity+1}))}>+</button></div></div><button className="delete" onClick={()=>dispatch(removeItem(item.id))}>Delete</button></article>)}<div className="actions"><button onClick={()=>navigate('plants')}>Continue Shopping</button><button disabled={!items.length} onClick={()=>setMessage('Checkout Coming Soon!')}>Checkout</button></div><p role="status">{message}</p></main>;
}
