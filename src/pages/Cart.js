import { useContext } from "react";
import { CartContext } from "../context/CartContext";

export default function Cart() {
    const { cart, removeFromCart } = useContext(CartContext);

    const total = cart.reduce((sum,item) => sum + item.price, 0);

    return (
        <div style={{padding: 20}}>
            <h1> your cart </h1>
            {cart.length === 0 ? <p>No items in cart </p>: null}
            {cart.map((item, index) => (
                <div key={index}>
                    {item.name} - ${item.price}{" "}
                    <button onClick={() => removeFromCart(item.id) }>Remove</button>
                    </div>
            ))}
            <h2>Total: ${total}</h2>
        </div>

    )

}