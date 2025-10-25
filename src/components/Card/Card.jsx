import { useState } from "react";
import { useParams } from "react-router-dom";

export default function Card() {
    const { id } = useParams();


    const [events, setEvents] = useState({
        state: "loading"
    })

    const singleEvent = events[id].event_data

    if (id > events.length || id < 0) {
        return (
            <ServerErrorPage error="The element you are looking for couldn't be found - 404" />
        );
    }

    return (
        <div className="container pt-5">
            <div
                className="card bg-dark text-white mx-auto"
                style={{
                    maxWidth: "800px",
                    overflow: "visible",
                    borderRadius: "1rem",
                }}
            >
                <img
                    src={singleEvent.image_url}
                    alt={`${singleEvent.name}-img`}
                    className="card-img-top object-fit-cover"
                    style={{
                        maxHeight: "400px",
                        objectPosition: "top",
                        borderTopLeftRadius: "1rem",
                        borderTopRightRadius: "1rem",
                    }}
                    onError={(e) => {
                        e.currentTarget.src = "/placeholder.png";
                    }}
                />
                <div className="card-body ">
                    <h2 className="card-title mb-3">{singleEvent.name}</h2>
                    <p className="fs-5">{singleEvent.description}</p>

                </div>
            </div>
        </div>
    );
}
