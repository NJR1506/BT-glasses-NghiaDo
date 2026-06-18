export default function RenderringElement(){
    const username = "Nguyen";
    const title = "Noi tinh yeu";
    const description = "Lorem........";



    const renderSong = () => {
        return(
            <div>
                <h1>ten bai hat: {title}</h1>
                <p>Loi bai hat: {description}</p>
            </div>
        )
        
    }
    
    
    
    return(
        <div>
            <h1>RenderingElement</h1>
            <div>{username}</div>

            {renderSong()}
        </div>
    );
}