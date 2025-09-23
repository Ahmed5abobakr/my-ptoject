import { useContext } from "react";
import { CartContext } from "../context/CartContext";

const productsList = [
  { id: 1, name: "Product A", price: 100 },
  { id: 2, name: "Product B", price: 150 },
  { id: 3, name: "Product C", price: 200 },
];

export default function Products() {
    const { addToCart } = useContext(CartContext);

    return (
        <div style={{padding:20}}>
            <h1>Products</h1>
            {productsList.map((p) => (
                <div key={p.id} style={{ margin: "10px 0"}}>
                    {p.name} - ${p.price}{" "}
                    <button onClick={() => addToCart(p)}>Add to Cart</button>
                    </div>

            ))}
        </div>
    )
}