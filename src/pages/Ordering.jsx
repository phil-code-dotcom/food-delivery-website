import TopBar from "../components/TopBar.jsx";
import NavBar from "../components/Navbar.jsx";
import RestaurantBanner from "../components/RestaurantBanner.jsx"
import OrderSection from "../components/OrderSection.jsx"
import MenuMobile from "../components/MenuMobile.jsx"
import food from "../assets/restaurant-food.svg"
import girl from "../assets/woman-eats-burger.svg"
import RestaurantInfo from "../components/RestaurantInfo.jsx"
import RestaurantMap from "../components/RestaurantMap.jsx"
import Reviews from "../components/Reviews.jsx"
import ReviewsMobile from "../components/ReviewsMobile.jsx"
import PopularRestaurants from "../components/PopularRestaurants.jsx"

const restaurant = {

    name: "Tandoori Pizza London",
    tagline: "Desi Flavours with a blend of Italian aesthetics!",
    minOrder: 12,
    delivery: "20-25 Minutes",
    rating: 3.4,
    reviews: 1360,
    openUntil: "3:00 AM",
    image: food,
}

export default function Ordering() {
    return (
        <>
            <TopBar />
            <NavBar />

            <div className="hidden lg:block">
                <RestaurantBanner restaurant={restaurant} theme="ash" girlImage={girl} />
            </div>

            <div className="hidden lg:block">
                <OrderSection restaurantName="Tandoori Pizza London" />
            </div>

            <div className="lg:hidden">
                <MenuMobile restaurantName={restaurant.name} />
            </div>

            <RestaurantInfo />

            <RestaurantMap />

            <div className="hidden lg:block">
                <Reviews rating={restaurant.rating} total={restaurant.reviews} />
            </div>

            <div className="lg:hidden">
                <ReviewsMobile rating={restaurant.rating} total={restaurant.reviews} />
            </div>

            <PopularRestaurants heading="Similar Restaurants" />
        </>
    );
}