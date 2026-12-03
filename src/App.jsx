import Hero from "./components/Hero.jsx"
import ExclusiveDeal from "./components/ExclusiveDeals.jsx"
import OrderUk from "./components/OrderUk.jsx"
import PopularRestaurants from "./components/PopularRestaurants.jsx"
import PersonalizedOrder from "./components/PersonalizedOrder.jsx"
import Partners from "./components/Partners.jsx"
import AboutUs from "./components/AboutUs.jsx"
import Stats from "./components/Stats.jsx"

export default function App() {
    return (
        <>
            <main className="max-w-[1728px] mx-auto">
                <div className="max-w-[1528px] mx-auto px-4 lg:px-20">
                    <Hero />
                    <ExclusiveDeal />
                    <OrderUk />
                    <PopularRestaurants />
                    <PersonalizedOrder />
                    <Partners />
                    <AboutUs />
                    <Stats />
                </div>
            </main>
        </>
    )
}