import { useState } from "react"

export default function Counter() {
    const[count, setCount] = useState(0);
    const handleAdd =() => {
        const Newcount = count + 1
        setCount(Newcount)


    }

    return(
        <div className="border-2 rounded-2xl p-8 bg-green-500">
            <h3>count {count}</h3>
            <button onClick={handleAdd}>Add Me Now</button>
        </div>
    )
}