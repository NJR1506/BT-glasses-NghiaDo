import {useState} from "react";


export default function State() {
    /**
     * count co gia tri mac dinh la 0
     * setCount: la ham de cap nhat lai gia tri moi cho count
     */
   const [count, setCount] = useState(0);
    console.log("State");

    const handleIncrease = () => {
      setCount(count + 1);
    };

    return(
        <div>
            <h1>State</h1>
            <p>Number: {count}</p>
            <button onClick={handleIncrease} 
            type="button" 
            className="text-white bg-brand box-border border border-transparent hover:bg-brand-strong focus:ring-4 focus:ring-brand-medium shadow-xs font-medium leading-5 rounded-base text-sm px-4 py-2.5 focus:outline-none">
            Increase
            </button>
        </div>
    )
}