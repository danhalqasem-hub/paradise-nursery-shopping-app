import React from 'react';
import {useDispatch,useSelector} from 'react-redux';
import {addItem,selectCartCount} from './CartSlice.jsx';
const categories=[
 {name:'Foliage Plants', plants:[['Snake Plant',18,'Upright patterned leaves'],['ZZ Plant',24,'Glossy dark foliage'],['Monstera',32,'Broad split leaves'],['Pothos',15,'Trailing green vines'],['Rubber Plant',27,'Rich burgundy-green leaves'],['Spider Plant',14,'Arching striped leaves']]},
 {name:'Aromatic Plants', plants:[['Lavender',16,'Fragrant purple flowers'],['Rosemary',12,'Needle-like aromatic foliage'],['Mint',10,'Fresh scented leaves'],['Basil',11,'Soft fragrant green leaves'],['Lemon Balm',13,'Lemon-scented foliage'],['Scented Geranium',19,'Aromatic textured leaves']]},
 {name:'Flowering Plants', plants:[['Peace Lily',25,'Elegant white blooms'],['Anthurium',30,'Vivid red spathes'],['African Violet',17,'Compact violet flowers'],['Orchid',35,'Graceful orchid blossoms'],['Begonia',21,'Colorful blooms'],['Kalanchoe',16,'Clusters of bright flowers']]}
];
export default function ProductList({page,navigate,cartPage}){
 const dispatch=useDispatch();
 const items=useSelector(state=>state.cart.items);
 const count=useSelector(selectCartCount);
 return <><header className="navbar"><button className="brand" onClick={()=>navigate('home')}>Paradise Nursery</button><nav aria-label="Main navigation"><a href="#home" onClick={e=>{e.preventDefault();navigate('home')}}>Home</a><a href="#plants" onClick={e=>{e.preventDefault();navigate('plants')}}>Plants</a><a href="#cart" onClick={e=>{e.preventDefault();navigate('cart')}}>Cart <span aria-label={`${count} items in cart`}>🛒 {count}</span></a></nav></header>
 {page==='cart'?cartPage:<main className="catalog"><h1>Explore our plants</h1>{categories.map((category,ci)=><section key={category.name}><h2>{category.name}</h2><div className="plant-grid">{category.plants.map(([name,price,description],i)=>{const id=ci*6+i+1; const plant={id,name,price,description,image:`./plant-${id}.svg`};const added=items.some(item=>item.id===id);return <article className="plant-card" key={id}><img src={plant.image} alt={name}/><h3>{name}</h3><p>{description}</p><strong>${price.toFixed(2)}</strong><button disabled={added} onClick={()=>dispatch(addItem(plant))}>{added?'Added to Cart':'Add to Cart'}</button></article>})}</div></section>)}</main>}</>;
}
