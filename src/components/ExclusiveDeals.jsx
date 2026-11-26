
import { useState } from "react"
import { FaCheckCircle } from "react-icons/fa"
import Button from "./Button.jsx"
import DealCard from "./DealCard.jsx"
import burger1 from "../assets/burger-1.svg"
import burger2 from "../assets/burger-2.svg"
import burger3 from "../assets/burger-3.svg"

const categories = ["Vegan", "Sushi", "Pizza & Fast food", "others"]

const deals = [
    { id: 1, name: "Chef Burgers London", discount: 40, image: burger1 },
    { id: 2, name: "Grand Ai Cafe London", discount: 20, image: burger2 },
    { id: 3, name: "Butterbrot Caf'e London", discount: 17, image: burger3 },
]

export default function ExclusiveDeals() {
    const [activeCategory, setActiveCategory] = useState("Pizza & Fast food")

    return (
        <section className="md:px-3 py-8 lg:py-12">
            <div className="flex items-center justify-between gap-3">
                <h2 className="text-base font-bold lg:text-2xl">
                    Up to -40%{" "}
                    <span className="lg:hidden">Discount Offers</span>
                    <span className="hidden lg:inline">Order.uk exclusive deals</span>
                </h2>

                <div className="relative lg:hidden">
                    <FaCheckCircle className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-ink" />
                    <select
                        value={activeCategory}
                        onChange={(e) => setActiveCategory(e.target.value)}
                        className="appearance-none rounded-full border border-ink py-2 pl-9 pr-4 text-xs font-medium text-ink"
                    >
                        {categories.map((category) => (
                            <option key={category} value={category}>
                                {category}
                            </option>
                        ))}
                    </select>
                </div>

                <div className="hidden items-center gap-4 lg:flex">
                    {categories.map((category) => (
                        <Button
                            key={category}
                            variant={category === activeCategory ? "tabActive" : "tab"}
                            value={category}
                            onClick={() => setActiveCategory(category)}
                        />
                    ))}
                </div>
            </div>

            <div className="mt-6 flex gap-3 md:gap-4 overflow-x-auto lg:mt-8 lg:grid lg:grid-cols-3 lg:overflow-visible">
                {deals.map((deal) => (
                    <DealCard
                        key={deal.id}
                        name={deal.name}
                        discount={deal.discount}
                        image={deal.image}
                    />
                ))}
            </div>
        </section>
    )
}