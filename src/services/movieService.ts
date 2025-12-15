import axios from "axios";
import type { FetchMoviesResponse } from "../types/movie";

export interface FetchMoviesParams {
  query: string;
  page?: number;
}

export default async function fetchMovies({
  query,
  page = 1,
}: FetchMoviesParams): Promise<FetchMoviesResponse> {
  const token = import.meta.env.VITE_TMDB_TOKEN;
  const response = await axios.get<FetchMoviesResponse>(
    `https://api.themoviedb.org/3/search/movie`,
    {
      params: {
        query,
        include_adult: false,
        language: "en-US",
        page,
      },
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );
  console.log(response.data);
  return response.data;
}
