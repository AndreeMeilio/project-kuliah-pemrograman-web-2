"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";

import FilmForm from "@/components/FilmForm";
import Loading from "@/components/Loading";
import Error from "@/components/Error";

import {
    useFilm,
    useUpdateFilm,
} from "@/hooks/useFilms";

import styles from "../../create/CreateFilmPage.module.css";

export default function EditFilmPage() {

    const router = useRouter();

    const { id } = useParams();

    const {
        data: film,
        isPending,
        error,
    } = useFilm(id);

    const updateFilm = useUpdateFilm();

    const [formData, setFormData] = useState({
        title: "",
        synopsis: "",
        genre: "",
        director: "",
        release_year: "",
        duration: "",
        poster_url: "",
    });

    useEffect(() => {

        if (film) {

            setFormData({
                title: film.title || "",
                synopsis: film.synopsis || "",
                genre: film.genre || "",
                director: film.director || "",
                release_year: film.release_year || "",
                duration: film.duration || "",
                poster_url: film.poster_url || "",
            });

        }

    }, [film]);

    const handleSubmit = async (e) => {

        e.preventDefault();

        try {

            await updateFilm.mutateAsync({
                id,
                data: formData,
            });

            alert("Movie updated successfully.");

            router.push(`/films/${id}`);

        } catch (error) {

            alert(error.message);

        }

    };

    if (isPending) {

        return (
            <Loading
                title="Loading Movie"
                message="Fetching movie information..."
            />
        );

    }

    if (error || !film) {

        return (
            <Error
                title="Movie Not Found"
                message="Unable to load movie information."
            />
        );

    }

    return (

        <main className={styles.container}>

            <button
                className={styles.backButton}
                onClick={() => router.push(`/films/${id}`)}
            >
                ← Back
            </button>

            <section className={styles.header}>

                <span className={styles.badge}>
                    ✏️ Edit Movie
                </span>

                <h1>Edit Movie</h1>

                <p>
                    Update the movie information below.
                </p>

            </section>

            <section className={styles.formSection}>

                <FilmForm
                    formData={formData}
                    setFormData={setFormData}
                    onSubmit={handleSubmit}
                    submitLabel="Update Movie"
                    loading={updateFilm.isPending}
                />

            </section>

        </main>

    );

}