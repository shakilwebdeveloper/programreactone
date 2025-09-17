import { useState } from "react"

export default function Batsman() {
const [runs, setRuns] = useState(0)

//  function handleClick=() => {
//     setRuns(runs + 1);
//   }

const handleSingal =() =>{
    const updatesingal = runs + 1
    setRuns(updatesingal)
}


const handleFour = () => {
   const updateFour = runs + 4
    setRuns(updateFour)
}

const handleSix = () => {
   const updateSix = runs + 6
    setRuns(updateSix)
}





    return(
        <div className=" w-11/12 mx-auto border-2 mt-10 p-8 flex gap-3 flex-col">
            <h2 className="text-4xl font-bold"> Count Run {runs}</h2>

            <button className="text-2xl font-bold block"> Total Run  Rate</button>
            <button onClick={handleSingal} className="text-2xl font-bold"> Single Run  Rate</button>
            <button onClick={handleFour}  className="text-2xl font-bold"> Total Four Run  Rate</button>
            <button onClick={handleSix} className="text-2xl font-bold"> Total six Run  Rate</button>

        </div>
    )
} 