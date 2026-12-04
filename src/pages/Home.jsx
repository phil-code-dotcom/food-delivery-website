import TopBar from "../components/TopBar.jsx";
import NavBar from "../components/Navbar.jsx";
import Hero from "../components/Hero.jsx"
import ExclusiveDeal from "../components/ExclusiveDeals.jsx"
import OrderUk from "../components/OrderUk.jsx"
import PopularRestaurants from "../components/PopularRestaurants.jsx"
import PersonalizedOrder from "../components/PersonalizedOrder.jsx"
import Partners from "../components/Partners.jsx"
import AboutUs from "../components/AboutUs.jsx"
import Stats from "../components/Stats.jsx"

export default function Home() {
    return (
        <>
            <TopBar />
            <NavBar />
            <Hero />
            <ExclusiveDeal />
            <OrderUk />
            <PopularRestaurants />
            <PersonalizedOrder />
            <Partners />
            <AboutUs />
            <Stats />
        </>
    )
}