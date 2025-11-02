import { useState, type JSX } from "react";

export const Counter = (): JSX.Element => {

    const [count, setCount] = useState(0);

    return (
        <section>
            <h2>El contador es: {count}</h2>
            <button onClick={()=> setCount(count + 1)} >Aumentar</button>
            <button onClick={()=> { 
                if(count > 0) setCount(count-1) 
             }
            }
            disabled = {count === 0} 
            >Disminuir</button>
        </section>
    );
}