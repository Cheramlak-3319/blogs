import { useEffect, useState } from "react";
import axios from "axios";

type MovieType = {
    id: string;
    original_language: string;
    original_title: string;
    overview: string;
    popularity: number;
    poster_path: string;
    release_date: string;
    title: string;
    video: boolean;
    vote_average: number;
    vote_count: number;
}
const MovieLists = () => {
  const [lists, setLists] = useState<MovieType[]>([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get(
          "https://api.themoviedb.org/3/discover/movie",
          {
            headers: {
              "Content-Type": "application/json",
              Authorization:
                "Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJmYTY2MTMxNTZiODA4NmRmNGI4M2YwMzUxOTViYTFlMyIsIm5iZiI6MTc1NjEyMjMxMC40MDMsInN1YiI6IjY4YWM0Y2M2OWJmNGUzMTRmMzc4MjNmMCIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ._KUSPq4uX4NokJfmWUOAeT3YBJ6OK86wL72oAEZBmB4",
            },
          }
        );
        setLists(response.data.results);
      } catch (error) {
        console.error("Error fetching movie lists:", error);
      }
    };

    fetchData();
  }, []);

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">My Movie Lists</h2>
      <ul>
        {lists.map((list) => (
          <li key={list.id} className="mb-2">
            🎬 {list.title}-{list.original_language}-{list.overview}-{list.release_date}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default MovieLists;
