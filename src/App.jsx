import Home from "./pages/Home.jsx"
import HomeLight from "./pages/HomeLight.jsx"
import RestarantDetail from "./pages/RestaurantDetail.jsx"

import Footer from "./components/Footer.jsx"
import RestaurantDetail from "./pages/RestaurantDetail.jsx"

export default function App() {
    return (
        <>
            <main className="max-w-[1728px] mx-auto">
                <div className="max-w-[1528px] mx-auto px-4 lg:px-20">
                    
                    {/* <Home /> */}

                    {/* <HomeLight /> */}

                    <RestaurantDetail />

                </div>
                <Footer />
            </main>

        </>
    )
}