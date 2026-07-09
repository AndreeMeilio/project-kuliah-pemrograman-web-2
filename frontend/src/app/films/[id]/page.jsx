"use client";

import { useRouter, useParams } from "next/navigation";

import {
  useFilm,
  useDeleteFilm,
} from "@/hooks/useFilms";

import {
  useReviews,
  useDeleteReview
} from "@/hooks/useReviews";

import Loading from "@/components/Loading";
import Error from "@/components/Error";
import ReviewCard from "@/components/ReviewCard";

import styles from "./FilmDetailPage.module.css";

export default function FilmDetailPage() {
  const router = useRouter();
  const { id } = useParams();

  const {
    data: film,
    isPending,
    error,
  } = useFilm(id);

  const {
    data: reviews = [],
    isPending: reviewLoading,
  } = useReviews(id);

  const deleteReview = useDeleteReview();

  const deleteFilm = useDeleteFilm();

  const handleDelete = async () => {
    const confirmDelete = window.confirm(
      "Delete this movie?"
    );

    if (!confirmDelete) return;

    await deleteFilm.mutateAsync(id);

    router.push("/films");
  };

  const handleDeleteReview = async (reviewId) => {

    const confirmed = window.confirm(
        "Are you sure you want to delete this review?"
    );

    if (!confirmed) return;

    try {

        await deleteReview.mutateAsync({
            id: reviewId,
            filmId: Number(id),
        });

        alert("Review deleted successfully.");

    } catch (error) {

        alert(error.message);

    }
  };

  if (isPending) {
    return (
      <Loading
        title="Loading Movie"
        message="Fetching movie detail..."
      />
    );
  }

  if (error || !film) {
    return (
      <Error
        title="Movie Not Found"
        message="Unable to find this movie."
      />
    );
  }

  return (
    <main className={styles.container}>
      <button
        className={styles.backButton}
        onClick={() => router.push("/films")}
      >
        ← Back
      </button>

      <section className={styles.movieSection}>
        <div className={styles.posterSection}>
          <img
            src={film.poster_url}
            alt={film.title}
            className={styles.poster}
          />
        </div>

        <div className={styles.infoSection}>
          <div className={styles.header}>
            <div>
              <h1>{film.title}</h1>

              <span className={styles.genre}>
                {film.genre}
              </span>
            </div>

            <div className={styles.actions}>
              <button
                className={styles.editButton}
                onClick={() =>
                  router.push(`/films/edit/${film.id}`)
                }
              >
                Edit
              </button>

              <button
                className={styles.deleteButton}
                onClick={handleDelete}
              >
                Delete
              </button>
            </div>
          </div>

          <div className={styles.meta}>
            <p>
              <strong>Director :</strong> {film.director}
            </p>

            <p>
              <strong>Release :</strong> {film.release_year}
            </p>

            <p>
              <strong>Duration :</strong> {film.duration} Minutes
            </p>
          </div>

          <div className={styles.synopsis}>
            <h3>Synopsis</h3>

            <p>{film.synopsis}</p>
          </div>
        </div>
      </section>

      <section className={styles.reviewSection}>
        <div className={styles.reviewHeader}>
          <h2>
            Reviews ({reviews.length})
          </h2>

          <button
            className={styles.addReviewButton}
            onClick={() =>
              router.push(`/reviews/create?film=${film.id}`)
            }
          >
            + Add Review
          </button>
        </div>

        {reviewLoading ? (
          <Loading
            title="Loading Reviews"
          />
        ) : reviews.length === 0 ? (
          <div className={styles.empty}>
            No reviews yet.
          </div>
        ) : (
          <div className={styles.reviewList}>
            {reviews.map((review) => (
              <ReviewCard
                key={review.id}
                review={review}
                onEdit={() =>
                  router.push(
                    `/reviews/edit/${review.id}`
                  )
                }
                onDelete={() =>
                  handleDeleteReview(review.id)
                }
              />
            ))}
          </div>
        )}
      </section>
    </main>
  );
}