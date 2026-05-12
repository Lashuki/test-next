'use client'
import { useState } from "react"


export default () => {

    const [isChecked, setIsChecked] = useState(false)

    const onChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setIsChecked(e.target.checked)
    }

    return (
        <>
            <input style={{ border: '1px solid black' }}
                type="checkbox"
                checked={isChecked}
                onChange={onChange}
            />


            { isChecked &&
                <ul>
                    <li>home</li>
                    <li>about</li>
                    <li>contact us</li>
                </ul>
            }
        </>
    )
}