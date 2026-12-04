import TopBar from "../components/TopBar.jsx";
import NavBar from "../components/Navbar.jsx";
import HeroLight from "../components/HeroLight.jsx";

export default function HomeLight() {
    return(
        <>
            <TopBar />
            <NavBar theme="light" />
            <HeroLight />
        </>
    )
}