export interface Movie {
    id: number;
    title: string;
    genre:string[];
    releaseYear: number | null;
    director: string | null;
    runtime: number | null;
    rating: number | null;
    overview: string;
    watched: boolean;
    inWatchlist: boolean;
}