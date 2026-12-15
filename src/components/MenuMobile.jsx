import { useState } from "react"
import { Search, Utensils, ChevronDown } from "lucide-react"
import PizzaCard from "./PizzaCard.jsx"
import { pizzas } from "../data/menu.js"
import forwardArrow from "../assets/forward-arr.svg"
import utensils from "../assets/utensils.svg"
import OfferCard from "./OfferCard.jsx"
import { offers } from "../data/offers.js"

const categories = ["Pizzas"]
const sortOptions = ["Pricing", "Name"]
const offer = offers[0]

function Dropdown({ value, onChange, options, prefix = "", bordered = false }) {
    return (
        <div className={`relative flex items-center ${bordered ? "border border-neutral-300 bg-[#F6F6F6] rounded-full py-2 p-4" : "gap-5"
            }`}>
            <select
                value={value}
                onChange={(e) => onChange(e.target.value)}
                className={`appearance-none rounded-full py-2 p-4 text-[16px] font-normal text-black outline-none `}
            >
                {options.map((option) => (
                    <option key={option} value={option}>
                        {`${prefix}${option}`}
                    </option>
                ))}
            </select>
            {/* <ChevronDown
                size={22}
                className="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2 rounded-full bg-neutral-300 p-0.5"
            /> */}
            <img src={forwardArrow} alt="" />
        </div>
    )
}

export default function MenuMobile({ restaurantName }) {
    const [query, setQuery] = useState("")
    const [category, setCategory] = useState("Pizzas")
    const [sortBy, setSortBy] = useState("Pricing")

    const visiblePizzas = pizzas.filter((pizza) =>
        pizza.name.toLowerCase().includes(query.toLowerCase())
    )

    return (
        <section className="py-6">
            <div className="relative mx-7">
                <input
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search from menu..."
                    aria-label="Search from menu"
                    className="h-14 w-full rounded-full border border-[#03081F] bg-transparent px-20 text-[18px] font-semibold outline-none"
                />
            </div>

            <h2 className="mt-7 text-center text-[18px] font-semibold text-black">
                Order from {restaurantName = "Tandoori Pizza London"}
            </h2>

            {/* Menu section */}
            <div className="mt-5 flex items-center justify-between rounded-xl border border-neutral-300 py-3 px-5">
                <div className="flex items-center gap-5">
                    {/* <span className="grid size-10 place-items-center rounded-lg bg-ink text-white">
                        <Utensils size={20} />
                    </span> */}
                    <img src={utensils} alt="" />
                    <span className="text-[32px] font-semibold text-black">Menu</span>
                </div>
                <Dropdown value={category} onChange={setCategory} options={categories} />
            </div>

            <div className="mt-6 flex items-center justify-between">
                <h3 className="text-[32px] font-semibold text-black pl-7">{category}</h3>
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

            <div className="mx-3 mt-6">
                <OfferCard
                    label="Special Offer"
                    title={offer.title}
                    discount={offer.discount}
                    image={offer.image}
                />
            </div>
        </section>
    )
}