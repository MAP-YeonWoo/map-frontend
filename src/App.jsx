import { useState, useEffect } from "react";
import axios from "axios";

function App() {
  const [movies, setMovies] = useState([]);

  useEffect(() => {
    axios
      .get("http://localhost:8080/movies")
      .then((res) => setMovies(res.data.results))
      .catch((err) => console.log("에러:", err));
  }, []);

  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: 16, padding: 16 }}>
      {movies.map((movie) => (
        <div key={movie.id} style={{ width: 200 }}>
          <img
            src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
            alt={movie.title}
            style={{ width: "100%", borderRadius: 8 }}
          />
          <p>{movie.title}</p>
        </div>
      ))}
    </div>
  );
}

export default App;
