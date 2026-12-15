import { useState } from "react"
import { Search } from "lucide-react"
import Button from "./Button.jsx"
import OfferCard from "./OfferCard.jsx"
import firstOrder from "../assets/offer-first-order.svg"
import vegan from "../assets/offer-vegan.svg"
import iceCream from "../assets/offer-ice-cream.svg"

const categories = [
    "Offers", "Burgers", "Fries", "Snacks", "Salads", "Cold drinks",
    "Happy Meal®", "Desserts", "Hot drinks", "Sauces", "Orbit®",
]

const offers = [
    { id: 1, title: "First Order Discount", discount: 20, image: firstOrder },
    { id: 2, title: "Vegan Discount", discount: 20, image: vegan },
    { id: 3, title: "Free Ice Cream Offer", discount: 100, image: iceCream },
]

export default function RestaurantOffers({ restaurantName }) {
    const [activeCategory, setActiveCategory] = useState("Offers")
    const [query, setQuery] = useState("")

    const visibleOffers = offers.filter((offer) =>
        offer.title.toLowerCase().includes(query.toLowerCase())
    )

    return (
        <section>
            <div className="mx-auto flex max-w-[1528px] items-center justify-between gap-6 px-16 pt-3">
                <h2 className="text-[32px] font-bold text-black">All Offers from {restaurantName}</h2>

                <div className="relative w-full max-w-[300px]">
                    <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-ink" />
                    <input
                        type="text"
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        placeholder="Search from menu..."
                        aria-label="Search from menu"
                        className="h-10 w-full rounded-full border border-ink bg-transparent pl-10 pr-4 text-sm outline-none"
                    />
                </div>
            </div>

            <div className="mt-8 bg-[#FC8A06] -mx-20">
                <div className="mx-auto flex w-full max-w-[1528px] items-center justify-center gap-4 overflow-x-auto py-4">
                    {categories.map((category) => (
                        <Button
                            key={category}
                            variant={category === activeCategory ? "catActive" : "cat"}
                            value={category}
                            onClick={() => setActiveCategory(category)}
                        />
                    ))}
                </div>
            </div>

            <div className="mx-auto max-w-[1528px] py-18">
                {visibleOffers.length === 0 ? (
                    <p className="text-center text-ink">No offers match "{query}"</p>
                ) : (
                    <div className="grid grid-cols-3 gap-4">
                        {visibleOffers.map((offer) => (
                            <OfferCard
                                key={offer.id}
                                restaurant={restaurantName}
                                title={offer.title}
                                discount={offer.discount}
                                image={offer.image}
                            />
                        ))}
                    </div>
                )}
            </div>
        </section>
    )
}