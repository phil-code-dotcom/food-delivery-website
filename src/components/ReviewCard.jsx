import { FaStar } from "react-icons/fa"
import { Clock } from "lucide-react"

export default function ReviewCard({ name, area, date, rating, text, avatar }) {
    return (
        <article className="rounded-md bg-white p-5">
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                    <img src={avatar} alt="" className="size-10 rounded-full object-cover" />
                    <div className="border-l-2 border-[#FC8A06] pl-3">
                        <p className="text-sm font-bold text-ink">{name}</p>
                        <p className="text-xs text-[#FC8A06]">{area}</p>
                    </div>
                </div>

                <div className="flex flex-col items-end gap-1">
                    <div className="flex gap-0.5 text-sm">
                        {Array.from({ length: 5 }, (_, i) => (
                            <FaStar key={i} className={i < rating ? "text-brand" : "text-neutral-300"} />
                        ))}
                    </div>
                    <p className="flex items-center gap-1 text-xs lg:text-[15px] text-black">
                        <Clock size={12} className="text-brand" />
                        {date}
                    </p>
                </div>
            </div>

            <p className="mt-5 text-[14px] leading-6 text-black">{text}</p>
        </article>
    )
}