import { useEvents } from "@/contexts/GlobalContext";
import { useState } from "react";
import styles from "./AdminTable.module.css";

export default function AdminTable() {
    const { events, addEvent, updateEvent, deleteEvent } = useEvents();
    const [editData, setEditData] = useState(null);

    const handleChange = (e, field) =>
        setEditData({ ...editData, [field]: e.target.value });

    const handleSave = () => {
        updateEvent(editData);
        setEditData(null);
    };

    const handleAddNew = () =>
        addEvent({ name: "Nuovo Evento", description: "", image_url: "" });

    if (!events.length) return <p>Nessun evento disponibile.</p>;

    return (
        <div className={styles.tableWrapper}>
            <div className={styles.tableHeader}>
                <h2>Eventi</h2>
                <button className="btnNew btn" onClick={handleAddNew}>
                    Nuovo Evento
                </button>
            </div>
            <table>
                <thead>
                    <tr>
                        <th>Nome</th>
                        <th>Descrizione</th>
                        <th>URL Immagine</th>
                        <th>Azioni</th>
                    </tr>
                </thead>
                <tbody>
                    {events.map((event) => (
                        <tr key={event.id}>
                            <td>
                                {editData?.id === event.id ? (
                                    <input
                                        type="text"
                                        value={editData.name}
                                        onChange={(e) => handleChange(e, "name")}
                                    />
                                ) : (
                                    event.name
                                )}
                            </td>
                            <td>
                                {editData?.id === event.id ? (
                                    <input
                                        type="text"
                                        value={editData.description}
                                        onChange={(e) => handleChange(e, "description")}
                                    />
                                ) : (
                                    event.description
                                )}
                            </td>
                            <td>
                                {editData?.id === event.id ? (
                                    <input
                                        type="url"
                                        value={editData.image_url}
                                        onChange={(e) => handleChange(e, "image_url")}
                                    />
                                ) : (
                                    event.image_url
                                )}
                            </td>
                            <td>
                                {editData?.id === event.id ? (
                                    <>
                                        <button className="editBtn btn" onClick={handleSave}>
                                            Salva
                                        </button>
                                        <button
                                            className="deleteBtn btn"
                                            onClick={() => setEditData(null)}
                                        >
                                            Annulla
                                        </button>
                                    </>
                                ) : (
                                    <>
                                        <button
                                            className="editBtn btn"
                                            onClick={() => setEditData(event)}
                                        >
                                            ✏️ Modifica
                                        </button>
                                        <button
                                            className="deleteBtn btn"
                                            onClick={() => deleteEvent(event.id)}
                                        >
                                            🗑️ Elimina
                                        </button>
                                    </>
                                )}
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}
