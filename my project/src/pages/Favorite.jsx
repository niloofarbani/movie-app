
import "../css/Favorite.css"
import { useMovieContext } from "../contexts/MovieContexts";
import MovieCard from "../components/MovieCard";
function Favorite(){
    const {favorites} = useMovieContext();
    if (favorites){
        return <div className="movies-grid" >
        {favorites.map((movie) => {
            return <MovieCard  movie={movie} key = {movie.id}/>
        })}
    </div>
    }

    return(
     <div className="favorite-empty">
        <h2>Nothing to show here</h2>
    </div>
)}

export default Favorite;