function Entry(props){
    return(
        <article>
            <div className="main-image">
                <img src={props.object.imgsrc.src} alt={props.object.imgsrc.alt}/>
            </div>
           <div className="info">
                <span>Place: {props.object.name}</span>
                <p>{props.object.time}Time</p>
                <a href={props.object.location}>See in Google map</a>
                <p>Info: {props.object.info}</p>
            </div> 
        </article>
    )
}
export default Entry

