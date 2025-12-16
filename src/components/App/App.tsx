import { useState, useEffect } from "react";
import toast, { Toaster } from "react-hot-toast";
import { keepPreviousData, useQuery } from "@tanstack/react-query";
import ReactPaginate from "react-paginate";

import fetchMovies from "../../services/movieService";
import SearchBar from "../SearchBar/SearchBar";
import MovieGrid from "../MovieGrid/MovieGrid";
import Loader from "../Loader/Loader";
import ErrorMessage from "../ErrorMessage/ErrorMessage";
import MovieModal from "../MovieModal/MovieModal";
import type { Movie } from "../../types/movie";
import type { FetchMoviesResponse } from "../../services/movieService";
import css from "./App.module.css";

export default function App() {
  const [selectedMovie, setSelectedMovie] = useState<Movie | null>(null);
  const [query, setQuery] = useState<string>("");
  const [page, setPage] = useState<number>(1);

  const { data, error, isLoading, isError } = useQuery<FetchMoviesResponse>({
    queryKey: ["movies", query, page],
    queryFn: () => fetchMovies({ query, page }),
    enabled: !!query,
    placeholderData: keepPreviousData,
  });

  // const movies = data?.results ?? [];
  // const totalPages = data?.total_pages ?? 0;
  // const movies: Movie[] = data ? data.results : [];
  // const totalPages = data ? data.total_pages : 0;
  const { results: movies, total_pages: totalPages } = data ?? {
    results: [],
    total_pages: 0,
  };

  useEffect(() => {
    if (data && data.results.length === 0) {
      toast.error("No movies found for your request.");
    }
  }, [data]);

  const handleSearch = (newQuery: string) => {
    setQuery(newQuery);
    setPage(1);
  };

  const handleSelectMovie = (movie: Movie) => {
    setSelectedMovie(movie);
  };

  const handleCloseModal = () => {
    setSelectedMovie(null);
  };

  // const searchMovies = async (query: string) => {
  //   setIsLoading(true);
  //   setError(false);
  //   try {
  //     const data = await fetchMovies({ query });
  //     const result = data.results;
  //     if (result.length === 0) {
  //       toast.error("No movies found for your request.");
  //     }
  //     console.log(result);
  //     setMovies(result);
  //     setIsLoading(false);
  //   } catch (error) {
  //     console.log(error);
  //     setError(true);
  //     setIsLoading(false);
  //   }
  // };

  return (
    <div className={css.app}>
      <Toaster />
      <SearchBar onSubmit={handleSearch} />
      {isLoading && <Loader />}
      {isError && <ErrorMessage error={error.message} />}
      {movies.length > 0 && (
        <>
          <MovieGrid movies={movies} onSelect={handleSelectMovie} />
          {totalPages > 1 && (
            <ReactPaginate
              breakLabel="..."
              nextLabel="→"
              onPageChange={({ selected }) => setPage(selected + 1)}
              pageRangeDisplayed={5}
              marginPagesDisplayed={1}
              pageCount={totalPages}
              previousLabel="←"
              renderOnZeroPageCount={null}
              containerClassName={css.pagination}
              activeClassName={css.active}
              forcePage={page - 1}
            />
          )}
        </>
      )}
      {selectedMovie && (
        <MovieModal movie={selectedMovie} onClose={handleCloseModal} />
      )}
    </div>
  );
}
