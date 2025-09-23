import logo from './logo.svg';
import './App.css';
import {Routes, Route, Link} from "react-router-dom";
import Home from "./pages/Home";
import Products from "./pages/Products";
import Cart from "./pages/Cart";
import About from "./pages/About";

export default function App(){
  return (
    <div>
    <nav style={{padding: 10, background:"#eee"}}>
      <Link to="/" style={{margin: 10}}>Home</Link>
      <Link to="/products" style={{margin: 10}}>Products</Link>
      <Link to="/cart" style={{margin: 10}}>Cart</Link>
      <Link to="/about" style={{margin: 10}}>About</Link>
    </nav>

    <Routes>
      <Route path='/' element={<Home/>}/>
      <Route path='/products' element={<Products/>}/>
      <Route path='/cart' element={<Cart/>}/>
      <Route path='/about' element={<About/>}/>
    </Routes>
    </div>
  )
}
