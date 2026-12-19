import { useState } from "react"
import PizzaCard from "./PizzaCard.jsx"
import CategorySidebar from "./CategorySidebar.jsx"
import { pizzas } from "../data/menu.js"
import Basket from "./Basket.jsx"
import Dropdown from "./Dropdown.jsx"
import searchIcon from "../assets/search.svg"

const sortOptions = ["Pricing", "Name"]

export default function OrderSection({ restaurantName }) {
    const [query, setQuery] = useState("")
    const [category, setCategory] = useState("Pizzas")
    const [sortBy, setSortBy] = useState("Pricing")

    const visiblePizzas = pizzas.filter((pizza) =>
        pizza.name.toLowerCase().includes(query.toLowerCase())
    )

    return (
        <section className="py-10">
            <div className="flex items-center justify-between gap-6">
                <h2 className="text-[32px] font-semibold text-black">Order from {restaurantName}</h2>
                <div className="relative w-full max-w-[300px]">
                    <img
                        src={searchIcon}
                        alt=""
                        className="pointer-events-none absolute left-4 top-1/2 size-[26px] -translate-y-1/2"
                    />
                    <input
                        type="text"
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        placeholder="Search from menu..."
                        aria-label="Search from menu"
                        className="h-11 w-full rounded-full border border-ink bg-transparent pl-14 pr-5 text-sm outline-none"
                    />
                </div>
            </div>

            <div className="mt-8 grid grid-cols-[1fr_2.1fr_1fr] items-start gap-6">
                <CategorySidebar active={category} onChange={setCategory} />

                <div>
                    <div className="flex items-center justify-between">
                        <h3 className="text-2xl font-bold text-ink">{category}</h3>
                        <Dropdown
                            value={sortBy}
                            onChange={setSortBy}
                            options={sortOptions}
                            prefix="Sort by "
                            bordered={true}
                        />
                    </div>
                    <div className="mt-4 flex flex-col gap-6">
                        {visiblePizzas.map((pizza) => (
                            <PizzaCard
                                key={pizza.id}
                                name={pizza.name}
                                spice={pizza.spice}
                                description={pizza.description}
                                image={pizza.image}
                                sizes={pizza.sizes}
                                favourite={pizza.favourite}
                            />
                        ))}
                    </div>
                </div>

                <Basket />
            </div>
        </section>
    )
}