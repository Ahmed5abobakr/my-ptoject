import { useEffect,useState } from "react";

export default function Home() {
    const [time, setTime] = useState(400);

    useEffect(() => {
        if(time <= 0) {return;} else{
        const timer = setInterval(()=> {
            setTime((t) => t - 1);
        },1000); 
        return () => clearInterval(timer);}
    },[time]);

    const minutes = Math.floor(time / 60);
    const seconds = time % 60;

    return (
        <div style={{ padding:20 }}>
                  <h1>Welcome to Our Shop 🛍️</h1>
      <h2>Special Offer Ends In:</h2>
      <h3>
        {minutes}:{seconds < 10 ? `0${seconds}` : seconds}
      </h3>
        </div>
    )
}