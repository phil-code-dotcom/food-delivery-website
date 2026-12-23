import { BrowserRouter, Routes, Route, Link } from "react-router-dom"
import Home from "./pages/Home.jsx"
import HomeLight from "./pages/HomeLight.jsx"

import Footer from "./components/Footer.jsx"
import RestaurantDetail from "./pages/RestaurantDetail.jsx"
import RestaurantDetailLight from "./pages/RestaurantDetailLight.jsx"
import Ordering from "./pages/Ordering.jsx"

export default function App() {
    return (
        <>
            <BrowserRouter>
                <main className="max-w-[1728px] mx-auto">
                <div className="max-w-[1528px] mx-auto px-4 lg:px-20">
                    
                    {/* <Home /> */}

                    {/* <HomeLight /> */}

                    {/* <RestaurantDetail /> */}

                    {/* <RestaurantDetailLight /> */}

                    {/* <Ordering /> */}

                    <Routes>
                        <Route path="/" element={<Home />}/>
                        <Route path="/restaurant" element={<RestaurantDetail />}/>
                        <Route path="/order" element={<Ordering />}/>
                        <Route path="/menu" element={<Home />}/>
                        <Route path="/offer" element={<Home />}/>
                    </Routes>

                </div>
                <Footer />
            </main>

            </BrowserRouter>
        </>
    )
}