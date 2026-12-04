import Home from "./pages/Home.jsx"
import HomeLight from "./pages/HomeLight.jsx"
import Footer from "./components/Footer.jsx"

export default function App() {
    return (
        <>
            <main className="max-w-[1728px] mx-auto">
                <div className="max-w-[1528px] mx-auto px-4 lg:px-20">
                    
                    {/* <Home /> */}

                    <HomeLight />

                </div>
                <Footer />
            </main>

        </>
    )
}