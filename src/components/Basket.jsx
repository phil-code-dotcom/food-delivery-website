import { Clock, ShoppingBasket, Trash2, ChevronDown, Tag, Bike, Store, ArrowRight } from "lucide-react"
import { basketItems, totals } from "../data/basket.js"

const options = [
    { id: 1, label: "Choose your free item...", icon: ChevronDown },
    { id: 2, label: "Apply Coupon Code here", icon: Tag },
]

const fulfilment = [
    { id: 1, title: "Delivery", sub: "starts at 17:50", icon: Bike, active: true },
    { id: 2, title: "Collection", sub: "starts at 12:00", icon: Store, active: false },
]

export default function Basket() {
    return (
        <div className="flex flex-col gap-4">
            <div className="flex items-center justify-center gap-2 rounded-xl bg-brand px-6 py-8 text-[18px] font-medium text-white">
                <Clock size={18} />
                Open until 3:00 AM
            </div>

            <div className="overflow-hidden rounded-xl bg-white shadow-lg">
                <div className="flex items-center justify-center gap-3 bg-[#028643] py-8 text-xl font-bold text-white">
                    <ShoppingBasket size={26} />
                    My Basket
                </div>

                <ul>
                    {basketItems.map(({ id, qty, price, name, note }) => (
                        <li key={id} className="flex items-center gap-3 border-b border-neutral-200 px-4 py-3">
                            <span className="grid size-8 shrink-0 place-items-center rounded-full bg-brand text-xs font-bold text-white">
                                {qty}x
                            </span>
                            <div className="flex-1">
                                <p className="text-sm font-bold text-price">£{price.toFixed(2)}</p>
                                <p className="text-sm font-semibold text-ink">{name}</p>
                                {note && <p className="text-xs text-neutral-500">{note}</p>}
                            </div>
                            <Trash2 size={16} className="text-neutral-500" />
                        </li>
                    ))}
                </ul>

                <dl className="flex flex-col gap-3 px-4 py-4 text-sm text-ink">
                    {totals.map(({ label, value }) => (
                        <div key={label} className="flex justify-between">
                            <dt className="font-semibold">{label}:</dt>
                            <dd>{value}</dd>
                        </div>
                    ))}
                </dl>

                <div className="mx-4 flex items-center justify-between rounded-lg bg-brand px-4 py-3 text-white">
                    <span className="text-sm font-semibold">Total to pay</span>
                    <span className="text-2xl font-bold">£127.90</span>
                </div>

                <div className="mt-4 flex flex-col gap-2 px-4">
                    {options.map(({ id, label, icon: Icon }) => (
                        <div
                            key={id}
                            className="flex items-center justify-between rounded-lg bg-neutral-100 px-4 py-3 text-xs font-semibold text-ink"
                        >
                            {label}
                            <span className="grid size-5 place-items-center rounded-full bg-neutral-300">
                                <Icon size={12} />
                            </span>
                        </div>
                    ))}
                </div>

                <div className="mt-4 grid grid-cols-2 gap-2 px-4">
                    {fulfilment.map(({ id, title, sub, icon: Icon, active }) => (
                        <div
                            key={id}
                            className={`flex flex-col items-center gap-1 rounded-lg border px-2 py-3 text-center text-xs ${
                                active ? "border-price bg-white text-price" : "border-transparent bg-neutral-100 text-neutral-500"
                            }`}
                        >
                            <Icon size={18} />
                            <span className="font-bold">{title}</span>
                            <span>{sub}</span>
                        </div>
                    ))}
                </div>

                <div className="p-4">
                    <button
                        type="button"
                        className="flex w-full items-center gap-3 rounded-lg bg-[#028643] px-4 py-4 font-bold text-white"
                    >
                        <span className="grid size-6 place-items-center rounded-full bg-white text-[#028643] mr-10 ">
                            <ArrowRight size={14} />
                        </span>
                        Checkout!
                    </button>
                </div>
            </div>
        </div>
    )
}