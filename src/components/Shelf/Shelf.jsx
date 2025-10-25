import { useEffect, useRef, useState } from "react";
import { NavLink } from "react-router-dom";
import styles from "./Shelf.module.css";

export default function Shelf({ events = [] }) {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [visibleCards, setVisibleCards] = useState(4);
    const trackRef = useRef(null);

    const handleResize = () => {
        const width = window.innerWidth;
        if (width <= 768) setVisibleCards(2);
        else if (width <= 1024) setVisibleCards(3);
        else setVisibleCards(4);
    };

    useEffect(() => {
        handleResize();
        window.addEventListener("resize", handleResize);
        return () => window.removeEventListener("resize", handleResize);
    }, []);

    const CARD_WIDTH = 250; // fixed width

    const handlePrev = () => {
        setCurrentIndex((prev) => Math.max(prev - 1, 0));
    };

    const handleNext = () => {
        const maxIndex = events.length - visibleCards;
        setCurrentIndex((prev) => Math.min(prev + 1, maxIndex >= 0 ? maxIndex : 0));
    };

    // Scroll to index on tablet/mobile
    useEffect(() => {
        const width = window.innerWidth;
        if (width <= 1024 && trackRef.current) {
            trackRef.current.scrollTo({
                left: currentIndex * CARD_WIDTH,
                behavior: "smooth",
            });
        }
    }, [currentIndex]);

    if (!events.length) {
        return (
            <div className={styles.shelfEmpty}>
                <h4 className="fw-semibold mb-2">No Results Found</h4>
                <p>Try adjusting your search or filters and try again.</p>
            </div>
        );
    }

    return (
        <div className={styles.shelfWrapper} style={{ maxWidth: `${CARD_WIDTH * visibleCards}px` }}>
            <div className={styles.shelfContainer}>
                <div
                    ref={trackRef}
                    className={styles.shelfTrack}
                    style={{
                        transform: window.innerWidth > 1024 ? `translateX(-${currentIndex * CARD_WIDTH}px)` : "none",
                    }}
                >
                    {events.map((event, index) => (
                        <div key={`${event.name}-${index}`} className={styles.shelfCardWrapper}>
                            <div className={styles.shelfCard}>
                                <NavLink to={`/event/${event.id}`}>
                                    <img src={event.image_url} alt={`${event.name}-img`} onError={(e) => (e.currentTarget.src = "/placeholder.jpg")} />
                                    <div>
                                        <h5>{event.name}</h5>
                                        <p>{event.description}</p>
                                    </div>
                                </NavLink>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Buttons only on desktop */}
            {window.innerWidth > 1024 && currentIndex > 0 && (
                <button className={`${styles.shelfNavButton} ${styles.left}`} onClick={handlePrev}>
                    ‹
                </button>
            )}
            {window.innerWidth > 1024 && events.length > visibleCards && currentIndex < events.length - visibleCards && (
                <button className={`${styles.shelfNavButton} ${styles.right}`} onClick={handleNext}>
                    ›
                </button>
            )}
        </div>
    );
}
