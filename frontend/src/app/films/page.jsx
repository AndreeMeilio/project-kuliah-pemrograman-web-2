"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";

import FilmCard from "@/components/FilmCard";
import Loading from "@/components/Loading";
import Error from "@/components/Error";

import {
  useFilms,
  useDeleteFilm,
} from "@/hooks/useFilms";

import styles from "./FilmsPage.module.css";

export default function FilmsPage() {
  const router = useRouter();

  const [search, setSearch] = useState("");

  const {
    data: films = [],
    isPending,
    error,
  } = useFilms();

  const deleteMutation = useDeleteFilm();

  const filteredFilms = useMemo(() => {
    return films.filter((film) => {
      const keyword = search.toLowerCase();

      return (
        film.title.toLowerCase().includes(keyword) ||
        film.genre.toLowerCase().includes(keyword) ||
        film.director.toLowerCase().includes(keyword)
      );
    });
  }, [films, search]);

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this movie?"
    );

    if (!confirmDelete) return;

    try {
      await deleteMutation.mutateAsync(id);

      alert("Movie deleted successfully.");
    } catch (err) {
      alert(err.message);
    }
  };

  if (isPending) {
    return (
      <Loading
        title="Loading Movies"
        message="Fetching movie collection..."
      />
    );
  }

  if (error) {
    return (
      <Error
        title="Failed to Load Movies"
        message={error.message}
      />
    );
  }

  return (
    <main className={styles.container}>
      <section className={styles.header}>
        <div>
          <h1 className={styles.title}>
            🎬 Movie Collection
          </h1>

          <p className={styles.subtitle}>
            Browse and manage your favorite movies.
          </p>
        </div>

        <button
          className={styles.addButton}
          onClick={() => router.push("/films/create")}
        >
          + Add Movie
        </button>
      </section>

      <section className={styles.toolbar}>
        <input
          type="text"
          placeholder="Search by title, genre or director..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className={styles.search}
        />

        <span className={styles.total}>
          {filteredFilms.length} Movie(s)
        </span>
      </section>

      {filteredFilms.length === 0 ? (
        <div className={styles.empty}>
          <h2>No Movies Found</h2>

          <p>
            There are no movies matching your search.
          </p>
        </div>
      ) : (
        <section className={styles.grid}>
          {filteredFilms.map((film) => (
            <FilmCard
              key={film.id}
              film={film}
              onDetail={() =>
                router.push(`/films/${film.id}`)
              }
              onEdit={() =>
                router.push(`/films/edit/${film.id}`)
              }
              onDelete={() =>
                handleDelete(film.id)
              }
            />
          ))}
        </section>
      )}
    </main>
  );
}