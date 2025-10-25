import SearchBar from "@/components/SearchBar/SearchBar";
import { useState } from "react";
import { NavLink } from "react-router-dom";
import styles from "./Header.module.css";

function Header() {
    const [menuOpen, setMenuOpen] = useState(false);
    const toggleMenu = () => setMenuOpen(!menuOpen);

    return (
        <header className={styles.header}>
            <NavLink to="/" className={styles.logo}>
                My Portfolio
            </NavLink>

            <button className={styles.hamburger} onClick={toggleMenu}>
                <span />
                <span />
                <span />
            </button>

            <nav className={`${styles.nav} ${menuOpen ? styles.open : ""}`}>
                <NavLink to="/">Home</NavLink>
                <NavLink to="/about">Chi Sono</NavLink>
                <NavLink to="/contact">Contattami!</NavLink>
                <SearchBar />
            </nav>
        </header>
    );
}

export default Header;
