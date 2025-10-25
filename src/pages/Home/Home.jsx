import Shelf from "@/components/Shelf/Shelf";
import { useEvents } from "@/contexts/GlobalContext";
export default function Home() {
    const { events } = useEvents();
    return (
        <>
            <Shelf events={events} />
        </>
    )
}