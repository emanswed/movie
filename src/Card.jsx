
import './Card.css';
function Card(props){


    return(
        <>
        <section className="all">
        <div className="card">
        <img src={`https://image.tmdb.org/t/p/w500${props.images}`} />
            <h1> {props.title}</h1>
        </div>
        </section>
        </>
    )
}

export default Card