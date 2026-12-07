import { BrowserRouter, Routes, Route, Link} from "react-router-dom";
import Movies from "./pages/Movies";
import "./App.css";

function Home() {
  return (
    <main>
      <h1>Welcome to CineList</h1>
      <p>Discover movies and keep track of what you want to watch. </p>

      <Link to="/movies">Explore Movies</Link>
    </main>
  );
}

function App() {
  return (
    <BrowserRouter>
      <nav>
        <Link to="/movies">Movies</Link>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/movies" element={<Movies />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
