import { useState } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"
import ReviewCard from "./ReviewCard.jsx"
import RatingCard from "./RatingCard.jsx"
import { reviews } from "../data/reviews.js"

const PER_PAGE = 3

export default function Reviews({ rating, total }) {
    const [start, setStart] = useState(0)

    const visible = reviews.slice(start, start + PER_PAGE)
    const atStart = start === 0
    const atEnd = start + PER_PAGE >= reviews.length

    return (
        <section className="relative mb-28 bg-[#D9D9D9] pb-23 pt-16 -mx-10">
            <div className="mx-auto max-w-[1528px] px-10">
                <div className="flex items-center justify-between">
                    <h2 className="text-[44px] font-bold text-black">Customer Reviews</h2>

                    <div className="flex gap-3">
                        <button
                            type="button"
                            aria-label="Previous reviews"
                            disabled={atStart}
                            onClick={() => setStart(start - 1)}
                            className="grid size-12 place-items-center rounded-full bg-brand text-ink disabled:opacity-40"
                        >
                            <ChevronLeft size={22} />
                        </button>
                        <button
                            type="button"
                            aria-label="Next reviews"
                            disabled={atEnd}
                            onClick={() => setStart(start + 1)}
                            className="grid size-12 place-items-center rounded-full bg-brand text-ink disabled:opacity-40"
                        >
                            <ChevronRight size={22} />
                        </button>
                    </div>
                </div>

                <div className="mt-8 grid grid-cols-3 gap-5">
                    {visible.map((review) => (
                        <ReviewCard
                            key={review.id}
                            name={review.name}
                            area={review.area}
                            date={review.date}
                            rating={review.rating}
                            text={review.text}
                            avatar={review.avatar}
                        />
                    ))}
                </div>
            </div>

            <RatingCard
                rating={rating}
                reviews={total}
                centered
                className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2"
            />
        </section>
    )
}