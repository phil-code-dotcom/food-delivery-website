import { Receipt, Bike, Clock } from "lucide-react"
import RatingCard from "./RatingCard.jsx"

const themeBgClasses = {
  default: "bg-ink",
  light: "bg-white",
  ash: "bg-slate-200"
};

export default function RestaurantBanner({ restaurant, theme="default", girlImage }) {

    const bgClass = themeBgClasses[theme] || "bg-white";

    const { name, tagline, minOrder, delivery, rating, reviews, openUntil, image } = restaurant

    const pills = [
        { id: 1, icon: Receipt, text: `Minimum Order: ${minOrder} GBP` },
        { id: 2, icon: Bike, text: `Delivery in ${delivery}` },
    ]

    return (
        <section className="relative mb-12 mt-6">
            <div className={`absolute inset-0 overflow-hidden rounded-2xl ${bgClass} `}>
                <img src={image} alt="" className="h-full w-full scale-110 object-cover opacity-15 blur-md" />
            </div>

            <div className="relative grid min-h-[477px] items-center gap-8 px-16 py-12 lg:grid-cols-2">
                <div>
                    <p className={`${theme==="default" ? "text-white" : "text-[#03081F]"} text-[20px]`}>{tagline}</p>
                    <h1 className={`mt-2 text-[54px] font-semibold ${theme==="default" ? "text-white" : "text-[#03081F]"}`}>{name}</h1>

                    <div className="mt-6 flex flex-wrap gap-4">
                        {pills.map(({ id, icon: Icon, text }) => (
                            <span
                                key={id}
                                className={`flex items-center gap-2 rounded-full border ${theme==="default" ? "border-white/70" : "bg-[#03081F]"}  px-6 py-4 text-sm font-medium text-white`}
                            >
                                <Icon size={20} />
                                {text}
                            </span>
                        ))}
                    </div>
                </div>

                <div className="relative justify-self-end">
                    <img
                        src={theme==="ash" ? girlImage : image}
                        alt={name}
                        className="aspect-[16/10] w-full max-w-[580px] rounded-xl object-cover shadow-xl"
                    />
                    <RatingCard rating={rating} reviews={reviews} className="absolute -bottom-3 -left-14" />
                </div>
            </div>

            <div className="absolute -bottom-8 left-0 flex items-center justify-center gap-2 rounded-tr-xl rounded-br-xl bg-brand px-10 py-4 text-lg font-medium text-white min-w-[335px]">
                <Clock size={20} />
                Open until {openUntil}
            </div>
        </section>
    )
}