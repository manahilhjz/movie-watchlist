import type { Movie } from "../types/Movie";
interface MovieCardProps { movie: Movie;}

function MovieCard({ movie }: MovieCardProps) {
    return (
        < article className="movie-card">
            <div className="movie-card-content">
                <h2>{movie.title}</h2>
                <p>{movie.releaseYear ?? "Year TBD"}</p>
                <p>Genre:{movie.genre.join(", ")}</p>
                <p>Director: {movie.director}</p>
                <p>Runtime: {movie.runtime}</p>
                <p>Rating: {movie.rating ?? "Not Rated"}</p>
                <p>{movie.overview}</p>
            </div>
        </article>
    );
}

export default MovieCard;