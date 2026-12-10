import { BrowserRouter, Routes, Route } from "react-router-dom";
import NavBar from "./components/NavBar.jsx";
import NavigateBackButton from "./components/NavigateBackButton.jsx";
import HomePage from "./pages/HomePage.jsx";
import ContentPage from "./pages/ContentPage.jsx";
import styles from "./App.module.css";

const data = [
    {
        id: "mars",
        title: "Mars",
        content: "Mars is called the Red Planet because of its iron-rich surface. It contains Olympus Mons, the tallest mountain in the solar system, and traces of ancient rivers."
    },
    {
        id: "venus",
        title: "Venus",
        content: "Venus has a dense atmosphere and clouds of sulfuric acid. Its powerful greenhouse effect makes it the hottest planet in our solar system."
    },
    {
        id: "nebula",
        title: "Orion Nebula",
        content: "The Orion Nebula is a luminous cloud of gas and dust where new stars form. It can be seen in the constellation Orion."
    },
    {
        id: "andromeda",
        title: "Andromeda Galaxy",
        content: "Andromeda is a large spiral galaxy approximately 2.5 million light-years away. It is one of the largest galaxies in our Local Group."
    }
];

export default function App() {
    return (
        <BrowserRouter>
            <div className={styles.mainContainer}>
                <NavBar data={data} />
                <main>
                    <Routes>
                        <Route path="/" element={<HomePage />} />
                        <Route path="/content/:id" element={<ContentPage data={data} />} />
                        <Route path="*" element={<h1>Page not found</h1>} />
                    </Routes>
                </main>
                <NavigateBackButton />
            </div>
        </BrowserRouter>
    );
}
