import OfferCard from "./OfferCard.jsx"
import utensils from "../assets/utensils.svg"
import { offers } from "../data/offers.js"
import { menuCategories } from "../data/menuCategories.js"

export default function CategorySidebar({ active, onChange }) {
    const offer = offers[0]

    return (
        <aside className="flex flex-col gap-6">
            <nav className="rounded-xl bg-white p-4 shadow-lg">
                <h2 className="flex items-center gap-3 px-2 pb-4 text-[32px] font-semibold text-black">
                    <img src={utensils} alt="" className="size-8" />
                    Menu
                </h2>

                <ul className="flex flex-col">
                    {menuCategories.map((category) => (
                        <li key={category}>
                            <button
                                type="button"
                                onClick={() => onChange(category)}
                                className={`w-full rounded-md px-4 py-3 text-left text-[22px] font-bold ${
                                    category === active ? "bg-ink text-white" : "text-ink"
                                }`}
                            >
                                {category}
                            </button>
                        </li>
                    ))}
                </ul>
            </nav>

            <OfferCard
                label="Special Offer"
                title={offer.title}
                discount={offer.discount}
                image={offer.image}
            />
        </aside>
    )
}