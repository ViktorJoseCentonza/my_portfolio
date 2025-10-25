import { useNavigate } from "react-router-dom";
import styles from "./ServerErrorPage.module.css";

export default function ServerErrorPage({ error }) {
    const navigate = useNavigate();

    return (
        <div className={styles.pageContainer}>
            <div className={styles.cardWrapper}>
                <div className={styles.card}>
                    <div className={styles.cardBody}>
                        <div className={styles.icon}>⚠️</div>
                        <h1 className={styles.title}>Oops! Something went wrong.</h1>
                        <p className={styles.message}>
                            {error || "An unexpected error occurred. Please try again later."}
                        </p>
                        <a href="/" className={styles.button}>
                            Go to Homepage
                        </a>
                    </div>
                </div>
            </div>
        </div>
    );
}
