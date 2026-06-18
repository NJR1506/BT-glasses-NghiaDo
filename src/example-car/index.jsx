import { useState } from "react"

export default function ExampleCar() {
    const [url, setUrl] = useState("public/images/red-car.jpg")
    // const handleRed = () => {
    //     setUrl("public/images/red-car.jpg")
    // }
    // const handleBlack = () => {
    //     setUrl("public/images/black-car.jpg")
    // }
    //  const handleSilver = () => {
    //     setUrl("public/images/silver-car.jpg")
    // }
    const handleChangeUrl = (url) => {
        setUrl(url);
    }



    return(
        <div>
            <div className="grid grid-cols-2">
                <div>
                    <img src={url} alt="" />
                </div>
                <div>
                    <button
                    onClick={() => handleChangeUrl("public/images/red-car.jpg")} 
                    type="button" 
                    class="text-white bg-danger focus:ring-4 focus:outline-none focus:ring-red-300 dark:focus:ring-red-800 font-medium rounded-base text-sm px-4 py-2.5 text-center leading-5">
                        Red</button>
                    <button 
                    onClick={() => handleChangeUrl("public/images/black-car.jpg")}
                    type="button" 
                    class="text-white bg-black focus:ring-4 focus:outline-none focus:ring-blue-300 dark:focus:ring-blue-800 font-medium rounded-base text-sm px-4 py-2.5 text-center leading-5">
                        Black</button>
                    <button 
                    onClick={() => handleChangeUrl("public/images/silver-car.jpg")}
                    type="button" 
                    class="text-white bg-gray-600 font-medium rounded-base text-sm px-4 py-2.5 text-center leading-5">
                        Silver</button>
                    
                </div>
            </div>
        </div>
    )
}