import { useNavigate } from "react-router-dom";
import styles from "./NavigateBackButton.module.css";

export default function NavigateBackButton() {
    const navigate = useNavigate();

    function handleBack() {
        navigate(-1);
    }

    return (
        <button type="button" className={styles.button} onClick={handleBack}>
            Go Back
        </button>
    );
}
