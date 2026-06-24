import { useEffect, useState } from "react"
import axios from "axios"
import Image from './assets/movie.jpg';



function App() {

const [movie,setMovie]=useState([])
const [type, setType] = useState("popular");
const [activePage, setActivePage] = useState(1);
const [selectedMovieId, setSelectedMovieId] = useState(null);


async function showMovies(type1,p){
 
  setType(type1)
  setActivePage(p)
const res = await axios.get(`https://api.themoviedb.org/3/movie/${type1}?api_key=4ebbff7966237db16c67ed776e1ed36b&language=en-US&page=${p}`)
setMovie(res.data.results)
// setPage(res.data.total_pages)
console.log(movie)
}



useEffect(() => {
    showMovies("popular", 1); // Load first page on first render
  }, []); 

  return (
    <>
    {/* <BrowserRouter> */}
     <div className="nav">
     <button onClick={() => showMovies('popular',1)} 
     style={{ fontWeight: type === 'popular' ? 'bold' : 'normal',
      color: type === 'popular' ? 'black' : 'white' }}>Popular</button>

<button onClick={() => showMovies('top_rated',1)}
  style={{ fontWeight: type === 'top_rated' ? 'bold' : 'normal',
    color: type === 'top_rated' ? 'black' : 'white' }}>Top Rated</button>

     </div>


     

     <section className="sec1">
     <div className="page">
    
    
      
<section className="all">
  {movie.map(movies => (
    <div className="card" key={movies.id}>
    {movies.id!==278 && movies.id!==637 && 
      <img src={`https://image.tmdb.org/t/p/w500${movies.poster_path}`} />}
       {movies.id==278 &&<img src={Image}/>}
       {movies.id == 637 && <img src={Image} />}
      <h3>{movies.title}</h3>
      <button onClick={() =>  setSelectedMovieId(movies.id)}>
            View more
          </button>
          
          {selectedMovieId === movies.id && (
            <div className="details">
   <p>{movies.overview}</p>
   <h1>Language: {movies.original_language}</h1>
            </div>
          )}
    </div>
  ))}
</section>



<div className="pagination">
  {Array.from({ length:20 }, (_, index) => (
    <button
      key={index}
      onClick={() => showMovies(type, index + 1)}
      className="page-button"
      style={{ fontWeight: activePage === index + 1 ? 'bold' : 'normal',
        color: activePage === index + 1 ? 'black' : 'white' }}>
      {index + 1}
    </button>
  ))}
</div>


        </div></section>

 </>
  )
}export default App