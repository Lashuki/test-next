'use client'

import { useState } from "react";

export default () => {

    const [counter, setCounter] = useState(0)

    const onClick = () => {
        setCounter(counter + 1)
        console.log(counter)
    }

    

    

    return (
        <>
            <button onClick={onClick}
            style={{border: "1px solid black", padding:"6px 8px"}}
            >
                {counter}
            </button>
        </>
    )
}