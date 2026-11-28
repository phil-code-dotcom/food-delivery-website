import Hero from "./components/Hero.jsx"
import ExclusiveDeal from "./components/ExclusiveDeals.jsx"
import OrderUk from "./components/OrderUk.jsx"
import PopularRestaurants from "./components/PopularRestaurants.jsx"

export default function App() {
    return (
        <>
            <main className="max-w-[1728px] mx-auto">
                <div className="max-w-[1528px] mx-auto px-4">
                    <Hero />
                    <ExclusiveDeal />
                    <OrderUk />
                    <PopularRestaurants />
                </div>
            </main>
        </>
    )
}