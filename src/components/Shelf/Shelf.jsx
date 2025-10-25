import { useEvents } from "@/contexts/GlobalContext";
import { useEffect, useRef, useState } from "react";
import { NavLink } from "react-router-dom";
import styles from "./Shelf.module.css";

export default function Shelf() {
    const { events, addEvent } = useEvents();

    const [currentIndex, setCurrentIndex] = useState(0);
    const [visibleCards, setVisibleCards] = useState(1);
    const [showModal, setShowModal] = useState(false);
    const [formData, setFormData] = useState({ name: "", description: "", image_url: "" });

    const trackRef = useRef(null);
    const CARD_WIDTH = 250 + 24;

    const handleResize = () => {
        const width = window.innerWidth;
        if (width <= 768) setVisibleCards(1);
        else if (width <= 1024) setVisibleCards(2);
        else setVisibleCards(3);
    };

    useEffect(() => {
        handleResize();
        window.addEventListener("resize", handleResize);
        return () => window.removeEventListener("resize", handleResize);
    }, []);

    useEffect(() => {
        const width = window.innerWidth;
        if (width <= 1024 && trackRef.current) {
            trackRef.current.scrollTo({
                left: currentIndex * CARD_WIDTH,
                behavior: "smooth",
            });
        }
    }, [currentIndex]);

    const handlePrev = () => setCurrentIndex((p) => Math.max(p - 1, 0));
    const handleNext = () => {
        const maxIndex = events.length - visibleCards;
        setCurrentIndex((p) => Math.min(p + 1, maxIndex >= 0 ? maxIndex : 0));
    };

    const openModal = () => {
        setFormData({ name: "", description: "", image_url: "" });
        setShowModal(true);
    };

    const closeModal = () => setShowModal(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        addEvent(formData);
        closeModal();
    };

    if (!events.length) {
        return (
            <div className={styles.shelfEmpty}>
                <h4>Nessun evento trovato</h4>
                <p>Prova ad aggiungere un nuovo evento.</p>
                <button className="btn" onClick={openModal}>
                    Nuovo Evento
                </button>
            </div>
        );
    }

    return (
        <>

            <div className={styles.shelfWrapper} style={{ maxWidth: `${CARD_WIDTH * visibleCards}px` }}>
                <div className={styles.shelfContainer}>
                    <div
                        ref={trackRef}
                        className={styles.shelfTrack}
                        style={{
                            transform:
                                window.innerWidth > 1024
                                    ? `translateX(-${currentIndex * CARD_WIDTH}px)`
                                    : "none",
                        }}
                    >
                        {events.map((event) => (
                            <div key={event.id} className={styles.shelfCardWrapper}>
                                <div className={styles.shelfCard}>
                                    <NavLink to={`/event/${event.id}`}>
                                        <img
                                            src={event.image_url}
                                            alt={event.name}
                                            onError={(e) => (e.currentTarget.src = "/placeholder.jpg")}
                                        />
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

                {window.innerWidth > 1024 && currentIndex > 0 && (
                    <button className={`${styles.shelfNavButton} ${styles.left}`} onClick={handlePrev}>
                        ‹
                    </button>
                )}
                {window.innerWidth > 1024 &&
                    events.length > visibleCards &&
                    currentIndex < events.length - visibleCards && (
                        <button className={`${styles.shelfNavButton} ${styles.right}`} onClick={handleNext}>
                            ›
                        </button>
                    )}
            </div>

            {showModal && (
                <div className={`d-flex ${styles.modalOverlay}`}>
                    <div className={styles.modalBox}>
                        <form onSubmit={handleSubmit}>
                            <h3>Aggiungi Nuovo Evento</h3>
                            <label>Nome</label>
                            <input
                                type="text"
                                value={formData.name}
                                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                required
                            />
                            <label>Descrizione</label>
                            <textarea
                                value={formData.description}
                                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                                required
                            />
                            <label>URL Immagine</label>
                            <input
                                type="url"
                                value={formData.image_url}
                                onChange={(e) => setFormData({ ...formData, image_url: e.target.value })}
                            />
                            <div className={`d-flex ${styles.modalActions}`}>
                                <button type="button" className="btn" onClick={closeModal}>
                                    Annulla
                                </button>
                                <button type="submit" className="btn">
                                    Salva
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </>
    );
}
