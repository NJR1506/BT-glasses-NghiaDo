export default function HandleEvent(){
    const handleDemoclick = () => {
        console.log("handleDemoClick");
        };
    const handleClickParams = (fullname) => {
        console.log(`Hello ${fullname}`);
        
    };

    return(
        <div>
            <h1>HandleEvent</h1>

            <button onClick={handleDemoclick} >Demo click</button>
            <button onClick={() => handleClickParams("Nghia")}>Demo click params</button>
        </div>
    )
}