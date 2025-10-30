import AdminTable from "@/components/AdminTable/AdminTable";
import ContentRow from "@/components/ContentRow/ContentRow";
import Shelf from "@/components/Shelf/Shelf";
import { useEvents } from "@/contexts/GlobalContext";
export default function Home() {
    const { events } = useEvents();
    return (
        <>
            <AdminTable />
            <Shelf events={events} />
            <ContentRow />
        </>
    )
}