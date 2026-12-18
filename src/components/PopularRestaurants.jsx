import PopularRestaurantsCard from "./PopularRestaurantsCard.jsx"
import restaurant1 from "../assets/popular-res-1.svg"
import restaurant2 from "../assets/popular-res-2.svg"
import restaurant3 from "../assets/popular-res-3.svg"
import restaurant4 from "../assets/popular-res-4.svg"
import restaurant5 from "../assets/popular-res-5.svg"
import restaurant6 from "../assets/popular-res-6.svg"

export default function PopularRestaurants( {heading="Popular Restaurants"} ) {
    const restaurantItems = [
        { image: restaurant1, text: "McDonald's London" },
        { image: restaurant2, text: "Papa Johns" },
        { image: restaurant3, text: "KFC West London" },
        { image: restaurant4, text: "Texas Chicken" },
        { image: restaurant5, text: "Burger King" },
        { image: restaurant6, text: "Shaurma 1" }
    ]
    return (
        <>
            <section className={`${heading==="Popular Restaurants" ? "max-md:py-8" : "max-md:pt-8"} max-md:-mx-4 max-md:px-4`}>

                <h2 className="font-bold text-[16px] md:text-[32px] md:pb-9 pb-5">
                    {heading}
                </h2>

                <div className="grid grid-cols-6 gap-33 md:gap-4 md:pb-9 overflow-x-auto">
                    {restaurantItems.map((item) => (
                        <PopularRestaurantsCard key={item.text} image={item.image} text={item.text} />
                    ))}
                </div>
            </section>
        </>
    );
}