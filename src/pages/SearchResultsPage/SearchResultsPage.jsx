import Shelf from "@/components/Shelf/Shelf.jsx";
import { useEvents } from "@/contexts/GlobalContext.jsx";
import { useEffect } from "react";
import { useSearchParams } from "react-router-dom";

export default function SearchResultPage() {


    const [searchParams] = useSearchParams();
    const query = searchParams.get("query");

    const [events, setEvents] = useEvents();
    const [filteredEvents, setfilteredEvents] = ([]);


    useEffect(
        setfilteredEvents(events.filter((event) => event.name.toLowerCase.includes(query)))
        , [])
    return (
        <>
            <h1 className="text-center my-4 text-light">
                Search Results for <span className="text-primary">"{query}"</span>
            </h1>
            <Shelf events={filteredEvents} />
        </>

    )
}