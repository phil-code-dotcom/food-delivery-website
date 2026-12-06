import { Receipt, Bike, Clock } from "lucide-react"
import RatingCard from "./RatingCard.jsx"
import restaurantGirl from "../assets/restaurant-girl.svg"
import ratingCardMobile from "../assets/rating-card-mobile.svg"

export default function RestaurantBannerMobile({ restaurant }) {
    let { name, tagline, minOrder, delivery, rating, reviews, openUntil, image } = restaurant
    
    let bg = image;
    image = restaurantGirl;

    tagline = "Desi Flavours with a blend of Italian aesthetics!";

    name = "Tandoori Pizza London";

    // console.log(bg)
    const pills = [
        { id: 1, icon: Receipt, text: `Minimum Order: ${minOrder} GBP` },
        { id: 2, icon: Bike, text: `Delivery in ${delivery}` },
    ]

    return (
        <section className="relative mt-4 overflow-hidden rounded-2xl bg-neutral-100 px-4 py-10">
            <img
                src={bg}
                alt=""
                className="absolute inset-0 h-full w-full scale-110 object-cover opacity-20 blur-md"
            />

            <div className="relative">
                <div className="relative mx-18">
                    <img src={image} alt={name} className="aspect-[16/10] w-full rounded-xl object-cover" />
                    {/* <RatingCard rating={rating} reviews={reviews} className="absolute -bottom-4 -left-6 " /> */}
                    <img src={ratingCardMobile} alt="" className="absolute -bottom-4 -left-6 w-[53px] h-[62px]"/>
                </div>

                <div className="-ml-4 mr-4 mt-10 flex items-center justify-center gap-3 rounded-r-2xl bg-brand px-6 py-3 font-medium text-white w-[335px]">
                    <Clock size={20} />
                    Open until {openUntil}
                </div>

                <div className="mt-6 text-center">
                    <p className="text-xs text-ink">{tagline}</p>
                    <h1 className="mt-1 text-[28px] font-bold text-ink">{name}</h1>
                </div>

                <div className="mt-4 flex flex-col gap-5 px-8">
                    {pills.map(({ id, icon: Icon, text }) => (
                        <span
                            key={id}
                            className="flex items-center gap-3 rounded-full bg-ink px-6 py-3 text-sm font-medium text-white"
                        >
                            <Icon size={20} />
                            {text}
                        </span>
                    ))}
                </div>
            </div>
        </section>
    )
}