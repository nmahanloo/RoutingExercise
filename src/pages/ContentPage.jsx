import { useParams } from "react-router-dom";

export default function ContentPage({ data }) {
    const { id } = useParams();
    const celestialObject = data.find((object) => object.id === id);

    if (!celestialObject) {
        return <h1>Celestial object not found</h1>;
    }

    return (
        <article>
            <h1>{celestialObject.title}</h1>
            <p>{celestialObject.content}</p>
        </article>
    );
}
