"use client";

import { useRouter } from "next/navigation";
import styles from "./Error.module.css";

export default function Error({
  title = "Something went wrong",
  message = "An unexpected error occurred.",
  backLabel = "Go Back",
  onBack,
}) {
  const router = useRouter();

  const handleBack = () => {
    if (onBack) {
      onBack();
      return;
    }

    router.back();
  };

  return (
    <div className={styles.container}>
      <div className={styles.card}>

        <div className={styles.icon}>
          ❌
        </div>

        <h2 className={styles.title}>
          {title}
        </h2>

        <p className={styles.message}>
          {message}
        </p>

        <button
          className={styles.button}
          onClick={handleBack}
        >
          ← {backLabel}
        </button>

      </div>
    </div>
  );
}