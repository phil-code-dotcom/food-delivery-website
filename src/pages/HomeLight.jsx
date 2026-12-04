import TopBar from "../components/TopBar.jsx";
import NavBar from "../components/Navbar.jsx";
import HeroLight from "../components/HeroLight.jsx";
import ExclusiveDeal from "../components/ExclusiveDeals.jsx"
import OrderUk from "../components/OrderUk.jsx"


export default function HomeLight() {
    return(
        <>
            <TopBar />
            <NavBar theme="light" />
            <HeroLight />
            <ExclusiveDeal />
            <OrderUk theme="light" />
        </>
    )
}