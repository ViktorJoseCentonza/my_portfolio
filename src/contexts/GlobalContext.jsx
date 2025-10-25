import { createContext, useContext, useState } from "react";

const eventsContext = createContext();

function EventsProvider({ children }) {
    const [events, setEvents] = useState([
        {
            id: 1,
            name: "Festival della Musica Estiva",
            description: "Tre giorni di concerti all’aperto, street food e divertimento.",
            image_url: "https://images.unsplash.com/photo-1507874457470-272b3c8d8ee2",
        },
        {
            id: 2,
            name: "Mostra d’Arte Contemporanea",
            description: "Opere di artisti emergenti in una cornice moderna e luminosa.",
            image_url: "https://images.unsplash.com/photo-1505761671935-60b3a7427bad",
        },
        {
            id: 3,
            name: "Conferenza Tech Innovazione 2025",
            description: "Esperti di tecnologia discutono di AI, design e futuro digitale.",
            image_url: "https://images.unsplash.com/photo-1551836022-4c4c79ecde16",
        },
        {
            id: 4,
            name: "Mercato Agricolo di Primavera",
            description: "Prodotti locali, formaggi, vino e specialità artigianali.",
            image_url: "https://images.unsplash.com/photo-1578916171728-46686eac8d58",
        },
        {
            id: 5,
            name: "Corsa per la Solidarietà",
            description: "Evento sportivo benefico tra le vie storiche della città.",
            image_url: "https://images.unsplash.com/photo-1554284126-aa88f22d8b74",
        },
        {
            id: 6,
            name: "Cinema sotto le Stelle",
            description: "Proiezioni di film classici nel parco, con pop-corn gratuito.",
            image_url: "https://images.unsplash.com/photo-1502136969935-8d0710f237f9",
        },
        {
            id: 7,
            name: "Festival del Gusto Italiano",
            description: "Chef locali e piatti tipici da ogni regione d’Italia.",
            image_url: "https://images.unsplash.com/photo-1551218808-94e220e084d2",
        },
        {
            id: 8,
            name: "Fiera del Libro e Cultura",
            description: "Incontri con autori, presentazioni e firmacopie in centro città.",
            image_url: "https://images.unsplash.com/photo-1512820790803-83ca734da794",
        },
        {
            id: 9,
            name: "Serata Comica Live",
            description: "Spettacolo di cabaret e stand-up comedy con artisti italiani.",
            image_url: "https://images.unsplash.com/photo-1519744792095-2f2205e87b6f",
        },
        {
            id: 10,
            name: "Expo del Videogioco 2025",
            description: "Nuove uscite, realtà virtuale e tornei per gamer di ogni età.",
            image_url: "https://images.unsplash.com/photo-1511512578047-dfb367046420",
        },
    ]);

    // --- NEW CRUD functions ---
    const addEvent = (event) => {
        setEvents((prev) => [...prev, { ...event, id: Date.now() }]);
    };

    const updateEvent = (updatedEvent) => {
        setEvents((prev) =>
            prev.map((e) => (e.id === updatedEvent.id ? updatedEvent : e))
        );
    };

    const deleteEvent = (id) => {
        setEvents((prev) => prev.filter((e) => e.id !== id));
    };

    return (
        <eventsContext.Provider value={{ events, addEvent, updateEvent, deleteEvent }}>
            {children}
        </eventsContext.Provider>
    );
}

function useEvents() {
    const context = useContext(eventsContext);
    return context;
}

export { EventsProvider, useEvents };

