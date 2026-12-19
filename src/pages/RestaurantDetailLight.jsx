import TopBar from "../components/TopBar.jsx";
import NavBar from "../components/Navbar.jsx";
import RestaurantBanner from "../components/RestaurantBanner.jsx"
import RestaurantBannerMobile from "../components/RestaurantBannerMobile.jsx"
import RestaurantOffers from "../components/RestaurantOffers.jsx"
import MenuMobile from "../components/MenuMobile.jsx"
import food from "../assets/restaurant-food.svg"
import MenuSection from "../components/MenuSection.jsx"
import { burgers } from "../data/burgers.js"
import { fries } from "../data/fries.js"
import { coldDrinks } from "../data/coldDrinks.js"
import RestaurantInfo from "../components/RestaurantInfo.jsx"
import RestaurantMap from "../components/RestaurantMap.jsx"
import Reviews from "../components/Reviews.jsx"
import ReviewsMobile from "../components/ReviewsMobile.jsx"
import PopularRestaurants from "../components/PopularRestaurants.jsx"

const restaurant = {
    name: "McDonald's East London",
    tagline: "I'm lovin' it!",
    minOrder: 12,
    delivery: "20-25 Minutes",
    rating: 3.4,
    reviews: 1360,
    openUntil: "3:00 AM",
    image: food,
}

export default function RestaurantDetail() {
    return (
        <>
            <TopBar />
            <NavBar />

            <div className="hidden lg:block">
                <RestaurantBanner restaurant={restaurant} theme="light"/>
            </div>

            <div className="lg:hidden">
                <RestaurantBannerMobile restaurant={restaurant} />
            </div>

            <div className="hidden lg:block">
                <RestaurantOffers restaurantName={restaurant.name} theme={"light"}/>
            </div>

            <div className="lg:hidden">
                <MenuMobile restaurantName={restaurant.name} />
            </div>

            <div className="hidden lg:block">
                <MenuSection title="Burgers" items={burgers} />
            </div>

            <div className="hidden lg:block">
                <MenuSection title="Fries" items={fries} />
            </div>

            <div className="hidden lg:block">
                <MenuSection title="Cold Drinks" items={coldDrinks} />
            </div>

            <RestaurantInfo />

            <RestaurantMap />

            <div className="hidden lg:block">
                <Reviews rating={restaurant.rating} total={restaurant.reviews} />
            </div>

            <div className="lg:hidden">
                <ReviewsMobile rating={restaurant.rating} total={restaurant.reviews} />
            </div>

            <PopularRestaurants heading="Similar Restaurants"/>
        </>
    )
}