import { useEvents } from "@/contexts/GlobalContext";
import styles from "./ContentRow.module.css";

export default function ContentRow() {
    const { events, addEvent } = useEvents();

    if (!events.length) {
        return (
            <div className={styles.emptyState}>
                <h4>No content found</h4>
                <p>Try adding a new event.</p>
            </div>
        );
    }

    return (
        <>
            <div className={styles.contentRowWrapper}>
                {events.map((event) => (
                    <section
                        key={event.id}
                        className={`${styles.contentRow} ${event.reverse ? styles.reverse : ""
                            }`}
                    >
                        <div className={styles.imageContainer}>
                            <img
                                src={event.image_url}
                                alt={event.name}
                                onError={(e) => (e.currentTarget.src = "/placeholder.jpg")}
                            />
                        </div>
                        <div className={styles.textContainer}>
                            <h2>{event.name}</h2>
                            <p>{event.description}</p>
                        </div>
                    </section>
                ))}
            </div>
        </>
    );
}
