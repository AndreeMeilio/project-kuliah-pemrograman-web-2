"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

import FilmForm from "@/components/FilmForm";

import { useCreateFilm } from "@/hooks/useFilms";

import styles from "./CreateFilmPage.module.css";

export default function CreateFilmPage() {
  const router = useRouter();

  const createFilm = useCreateFilm();

  const [formData, setFormData] = useState({
    title: "",
    synopsis: "",
    genre: "",
    director: "",
    release_year: "",
    duration: "",
    poster_url: "",
  });

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await createFilm.mutateAsync(formData);

      alert("Movie created successfully.");

      router.push("/films");
    } catch (error) {
      alert(error.message);
    }
  };

  return (
    <main className={styles.container}>

      <button
        className={styles.backButton}
        onClick={() => router.push("/films")}
      >
        ← Back
      </button>

      <section className={styles.header}>

        <span className={styles.badge}>
          🎬 Create Movie
        </span>

        <h1>Add New Movie</h1>

        <p>
          Fill in the information below to add a new movie
          into the collection.
        </p>

      </section>

      <section className={styles.formSection}>

        <FilmForm
          formData={formData}
          setFormData={setFormData}
          onSubmit={handleSubmit}
          submitLabel="Create Movie"
          loading={createFilm.isPending}
        />

      </section>

    </main>
  );
}