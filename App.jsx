import React,{useState} from 'react';
import AboutUs from './AboutUs.jsx';
import ProductList from './ProductList.jsx';
import CartItem from './CartItem.jsx';
import './App.css';
export default function App(){
  const [page,setPage]=useState('home');
  function navigate(next){setPage(next);window.scrollTo(0,0);}
  if(page==='home') return <main className="landing"><div className="hero"><div><p className="eyebrow">GROW SOMETHING BEAUTIFUL</p><h1>Paradise Nursery</h1><p>Bring nature home.</p><button onClick={()=>navigate('plants')}>Get Started</button></div><AboutUs/></div></main>;
  return <ProductList page={page} navigate={navigate} cartPage={<CartItem navigate={navigate}/>}/>;
}
