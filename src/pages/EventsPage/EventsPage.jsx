import Shelf from "../components/Shelf/Shelf";
import { useEvents } from "../contexts/GlobalContext";

export default function PrintModelsPage() {
    const { events } = useEvents()
    return (
        <div>
            <h1 className="ms-5">Most Popular Models</h1>
            <Shelf events={events} />
        </div>
    )
}