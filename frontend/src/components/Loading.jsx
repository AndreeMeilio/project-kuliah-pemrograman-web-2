"use client";

import styles from "./Loading.module.css";

export default function Loading({
  title = "Loading...",
  message = "Please wait while we fetch the data.",
}) {
  return (
    <div className={styles.container}>
      <div className={styles.card}>

        <div className={styles.spinner}></div>

        <h2 className={styles.title}>
          {title}
        </h2>

        <p className={styles.message}>
          {message}
        </p>

      </div>
    </div>
  );
}