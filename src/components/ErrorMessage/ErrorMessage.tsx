import css from "./ErrorMessage.module.css";

export default function ErrorMessage({ error }: { error: string }) {
  return <p className={css.text}>{error}</p>;
}
