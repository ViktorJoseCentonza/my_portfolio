import { useState } from "react";
import { useNavigate } from "react-router-dom";
import style from "./SearchBar.module.css";

export default function SearchBar() {
    let navigate = useNavigate();

    const [query, setQuery] = useState("")


    return (
        <>
            <form className={style.formContainer} onSubmit={(e) => {
                e.preventDefault();
                navigate(`/search?query=${query}`)

            }}>
                <input
                    className={style.searchInput}
                    type="search"
                    placeholder="Search..."
                    aria-label="Search"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                />

                <button className={style.searchButton} type="submit">Search</button>

            </form>

        </>
    )
}