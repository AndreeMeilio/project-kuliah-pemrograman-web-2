"use client";

import styles from "./FilmCard.module.css";

export default function FilmCard({
  film,
  onDetail,
  onEdit,
  onDelete,
}) {
  return (
    <div className={styles.card}>

      <div className={styles.posterContainer}>

        <img
          src={
            film.poster_url ||
            "https://placehold.co/300x450?text=No+Poster"
          }
          alt={film.title}
          className={styles.poster}
        />

        <span className={styles.genre}>
          {film.genre}
        </span>

      </div>

      <div className={styles.content}>

        <h2 className={styles.title}>
          {film.title}
        </h2>

        <div className={styles.meta}>

          <span>
            📅 {film.release_year}
          </span>

          <span>
            🎥 {film.director}
          </span>

          <span>
            ⏱️ {film.duration} min
          </span>

        </div>

        <p className={styles.synopsis}>
          {film.synopsis}
        </p>

        <div className={styles.actions}>

          <button
            className={styles.detailButton}
            onClick={onDetail}
          >
            Detail
          </button>

          <button
            className={styles.editButton}
            onClick={onEdit}
          >
            Edit
          </button>

          <button
            className={styles.deleteButton}
            onClick={onDelete}
          >
            Delete
          </button>

        </div>

      </div>

    </div>
  );
}