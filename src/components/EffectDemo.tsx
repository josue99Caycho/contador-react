import { useEffect, useState, type JSX } from "react";

export const EffectDemo = (): JSX.Element => {

    const [count, setCount] = useState(0);

    useEffect(()=> {

        document.title = `Clicks: ${count}`;
        console.log(`El título cambió a: ${count}`);

    }, [count] );

    return (
        <section>
            <h2>Contador: {count}</h2>
            <button onClick={()=> setCount(count + 1)} >Aumentar</button>
        </section>
    );
}