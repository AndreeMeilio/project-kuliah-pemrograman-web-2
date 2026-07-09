"use client";

import { useRouter } from "next/navigation";
import styles from "./page.module.css";

export default function HomePage() {
  const router = useRouter();

  return (
    <main className={styles.hero}>

      <div className={styles.overlay}></div>

      <section className={styles.content}>

        <span className={styles.badge}>
          🎬 Movie Review Community
        </span>

        <h1 className={styles.title}>
          Discover, Review,
          <br />
          and Share Your
          <span> Favorite Movies</span>
        </h1>

        <p className={styles.subtitle}>
          Explore hundreds of movies, read community reviews,
          and share your own opinion with other movie lovers.
        </p>

        <div className={styles.actions}>

          <button
            className={styles.primaryButton}
            onClick={() => router.push("/films")}
          >
            🎥 Explore Movies
          </button>

          <button
            className={styles.secondaryButton}
            onClick={() => window.scrollTo({
              top: document.body.scrollHeight,
              behavior: "smooth",
            })}
          >
            Learn More
          </button>

        </div>

      </section>

      <section className={styles.cards}>

        <div className={styles.card}>
          <h2>🎞 Movies</h2>
          <p>
            Browse your favorite movies complete with synopsis,
            genre, duration, director, and release year.
          </p>
        </div>

        <div className={styles.card}>
          <h2>⭐ Reviews</h2>
          <p>
            Read honest reviews from the community or
            write your own review for every movie.
          </p>
        </div>

        <div className={styles.card}>
          <h2>🌍 Community</h2>
          <p>
            Share opinions and discover what other people
            think about every movie.
          </p>
        </div>

      </section>

    </main>
  );
}