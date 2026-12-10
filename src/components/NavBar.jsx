import { Link } from "react-router-dom";
import styles from "./NavBar.module.css";

export default function NavBar({ data }) {
    const links = data.map(({ id, title }) => (
        <Link key={id} to={`/content/${id}`} className={styles.link}>
            {title}
        </Link>
    ));

    return (
        <nav className={styles.container} aria-label="Celestial objects">
            <Link to="/" className={styles.link}>Home</Link>
            {links}
        </nav>
    );
}
