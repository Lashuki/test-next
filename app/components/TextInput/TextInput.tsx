'use client'

import { useState } from "react";


export default () => {

    const [text, setText] = useState('');
    const onChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setText(e.target.value)
    }


    return (
        <>
            <input style={{border: "1px solid black"}} type="text"
            onChange={onChange}
            value={text}
            />
        </>
    )
}