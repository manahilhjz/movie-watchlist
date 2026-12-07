import { useEffect, useState} from "react";
import type { Movie } from "../types/Movie";
import { getMovies } from "../services/movieServices";
import MovieCard from "../components/MovieCard";

function Movies() {
    const [movies, setMovies] = useState<Movie[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        async function loadMovies() {
            try {
                const movieData= await getMovies();
                setMovies(movieData); }
                catch {
                    setError("Unable to load movies. Please try again"); }
                    finally { setLoading(false);}
                }
                loadMovies();
            }, []);

            if (loading) {
                return <p>Loading movies...</p>;
            }

            if (error) { return <p>{error}</p> }

            if (movies.length === 0) {
                return <p>No movies available.</p>;
        }

        return (
            <main className="movies-page">
                <h1>Explore Movies</h1>
                <p>Discover your next favourite movie.</p>
                <div className="movies-grid">
                    {movies.map((movie) => ( <MovieCard key={movie.id} movie={movie} /> ))}
                </div>
            </main>
        );
}

export default Movies;