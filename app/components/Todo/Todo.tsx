'use client'

import { useState } from "react"

export default () => {

    const [task, setTask] = useState("")
    const [tasks, setTasks] = useState(['first note'])

    const onChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setTask(e.target.value)
    }

    const onAdd = () => {
        setTasks([...tasks, task])
        setTask(" ")
    }

    return (
        <div>
            <div>
                <input type="text"
                    value={task}
                    onChange={onChange}
                    placeholder="todo text"
                    style={{ border: "1px solid black" }}
                />
            </div>
            <button
            style={{border: "4px solid black"}}
            onClick={onAdd}
            >todo დამატება</button>

            <ul>
                {
                    tasks.map((task, index )=> <li key={index}>{task}</li>)
                }
            </ul>
        </div>
    )
}