import { useRef } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"
import ReviewCard from "./ReviewCard.jsx"
import RatingCard from "./RatingCard.jsx"
import { reviews } from "../data/reviews.js"

export default function ReviewsMobile({ rating, total }) {
    const track = useRef(null)

    const scrollByCard = (direction) => {
        const card = track.current.firstElementChild
        track.current.scrollBy({ left: direction * (card.offsetWidth + 16), behavior: "smooth" })
    }

    return (
        <section className="bg-[#D9D9D9] py-10">
            <h2 className="text-center text-[28px] font-bold text-black">Customer Reviews</h2>

            <div className="mt-6 flex justify-center">
                <RatingCard rating={rating} reviews={total} centered />
            </div>

            <div
                ref={track}
                className="mt-13 flex snap-x snap-mandatory scroll-pl-5 gap-4 overflow-x-auto px-5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            >
                {reviews.map((review) => (
                    <div key={review.id} className="w-[85%] shrink-0 snap-start">
                        <ReviewCard
                            name={review.name}
                            area={review.area}
                            date={review.date}
                            rating={review.rating}
                            text={review.text}
                            avatar={review.avatar}
                        />
                    </div>
                ))}
            </div>

            <div className="mt-6 flex justify-center gap-4">
                <button
                    type="button"
                    aria-label="Previous review"
                    onClick={() => scrollByCard(-1)}
                    className="grid size-14 place-items-center rounded-full bg-brand text-ink"
                >
                    <ChevronLeft size={24} />
                </button>
                <button
                    type="button"
                    aria-label="Next review"
                    onClick={() => scrollByCard(1)}
                    className="grid size-14 place-items-center rounded-full bg-brand text-ink"
                >
                    <ChevronRight size={24} />
                </button>
            </div>
        </section>
    )
}