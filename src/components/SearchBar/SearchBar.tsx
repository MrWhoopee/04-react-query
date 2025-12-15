import css from "./SearchBar.module.css";
import toast, { Toaster } from "react-hot-toast";

interface SearchBarProps {
  onSubmit: (query: string) => void;
}

export default function SearchBar({ onSubmit }: SearchBarProps) {
  const notify = () => toast.error("Please enter your search query.");
  const handleSubmit = (formData: FormData) => {
    const query = formData.get("query");
    if (!query) {
      notify();
      return;
    }
    const trimmedQuery = String(query).trim();
    if (!trimmedQuery) {
      notify();
      return;
    }
    onSubmit(trimmedQuery);
  };
  return (
    <header className={css.header}>
      <Toaster />
      <div className={css.container}>
        <a
          className={css.link}
          href="https://www.themoviedb.org/"
          target="_blank"
          rel="noopener noreferrer"
        >
          Powered by TMDB
        </a>
        <form className={css.form} action={handleSubmit}>
          <input
            className={css.input}
            type="text"
            name="query"
            autoComplete="off"
            placeholder="Search movies..."
            autoFocus
          />
          <button className={css.button} type="submit">
            Search
          </button>
        </form>
      </div>
    </header>
  );
}
