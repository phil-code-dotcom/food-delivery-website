import { FaStar, FaStarHalfAlt } from "react-icons/fa"

function Stars({ rating }) {
    const rounded = Math.round(rating * 2) / 2

    return (
        <div className="flex gap-0.5 text-brand">
            {Array.from({ length: 5 }, (_, i) => {
                if (rounded >= i + 1) return <FaStar key={i} className="w-3"/>
                if (rounded === i + 0.5) return <FaStarHalfAlt key={i} className="w-3"/>
                return <FaStar key={i} className="text-neutral-300 w-3" />
            })}
        </div>
    )
}

export default function RatingCard({ rating, reviews, centered = false, className = "" }) {
    return (
        <div className={`rounded-lg bg-white px-3 py-3 shadow-lg ${className} ${centered ? "flex flex-col items-center" : ""}`}>
            <p className={`font-medium text-ink ${centered ? "text-5xl" : "text-2xl lg:text-5xl"}`}>{rating}</p>
            <Stars rating={rating} />
            <p className="mt-1 text-xs text-neutral-500">{reviews.toLocaleString("en-GB")} reviews</p>
        </div>
    )
}