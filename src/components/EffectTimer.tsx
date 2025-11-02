import { useEffect, useState, type JSX } from "react";

export const EffectTimer = (): JSX.Element => {

    const [seconds, setSeconds] = useState(0);

    useEffect(() => {

        const intervalId = setInterval(() => setSeconds(s => s + 1), 1000);
        console.log('Se inició el timer');

        return () => {
            clearInterval(intervalId);
            console.log('Se limpió el timer');
        };

    }, [])

    return <h2>Los segundos son: {seconds}</h2>
}