import { Plus } from "lucide-react"

export default function OfferCard({ restaurant, title, discount, image }) {
    return (
        <article className="relative aspect-[3/2] overflow-hidden rounded-xl">
            <img src={image} alt="" className="absolute inset-0 h-full w-full object-cover" />
            <div className="absolute inset-0 bg-linear-to-t from-ink/80 to-transparent" />

            <span className="absolute right-5 top-0 rounded-b-lg bg-ink p-3 text-[18px] font-bold text-white">
                -{discount}%
            </span>

            <div className="absolute bottom-4 left-5">
                <p className="text-[18px] text-[#FC8A06]">{restaurant}</p>
                <h3 className="text-[32px] font-bold text-white">{title}</h3>
            </div>

            <div className="absolute bottom-0 right-0 rounded-tl-[45px] w-[77px] h-[70px] bg-white p-2 flex items-center justify-center">
                <button
                    type="button"
                    aria-label={`Add ${title} to basket`}
                    className="grid place-items-center rounded-full bg-ink p-2 text-white"
                >
                    <Plus size={20} />
                </button>
            </div>
        </article>
    )
}