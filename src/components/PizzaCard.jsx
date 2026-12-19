import { useState } from "react"
import { FaPepperHot } from "react-icons/fa"
import heart from "../assets/heart.svg"

export default function PizzaCard({ name, spice, description, image, sizes, favourite = false, onAdd }) {
    const [selected, setSelected] = useState(sizes[0].label)

    return (
        <article className="rounded-xl bg-white p-8 shadow-lg">
            <div className="flex items-start justify-between gap-4">
                <div>
                    <h3 className="text-[20px] font-semibold leading-7 text-black max-w-[150px]">{name}</h3>
                    <div className="mt-3 flex gap-1 text-base">
                        {Array.from({ length: 5 }, (_, i) => (
                            <FaPepperHot
                                key={i}
                                className={`${i < spice ? "text-red-600" : "text-neutral-400"} w-[15px]`}
                            />
                        ))}
                    </div>
                </div>

                <div className="relative shrink-0">
                    <img src={image} alt={name} className="size-28 rounded-full object-cover" />
                    {favourite && (
                        <img src={heart} alt="Favourite" className="absolute -left-9 top-0" />
                    )}
                </div>
            </div>

            <p className="mt-6 text-[14px] leading-6 text-black max-w-[315px]">{description}</p>

            <div className="mt-6 flex flex-wrap gap-2 -mx-5">
                {sizes.map(({ label, price }) => {
                    const active = label === selected

                    return (
                        <button
                            key={label}
                            type="button"
                            onClick={() => {
                                setSelected(label)
                                onAdd?.({ label, price })
                            }}
                            className={`flex items-center gap-4 rounded-sm border px-3 py-2 text-sm font-bold min-w-[180px] ${active
                                    ? "border-[#03081F] bg-[#03081F] text-white"
                                    : "border-neutral-300 bg-white text-black"
                                }`}
                        >
                            {label}
                            <span className="rounded-sm bg-[#028643] px-3 py-1.5 text-white">
                                £{price.toFixed(2)}
                            </span>
                        </button>
                    )
                })}
            </div>
        </article>
    )
}