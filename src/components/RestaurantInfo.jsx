import InfoCard from "./InfoCard.jsx"
import HoursList from "./HoursList.jsx"
import { deliveryRows, openingRows, contact } from "../data/restaurantInfo.js"
import deliveryIcon from "../assets/delivery-pin.svg"
import contactIcon from "../assets/contact.svg"
import clockIcon from "../assets/clock-white.svg"

export default function RestaurantInfo() {
    return (
        <section className="py-3 mb-13">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 overflow-hidden rounded-lg bg-[#FBFBFB] shadow-lg max-md:pb-4 max-md:pt-8">
                <InfoCard title="Delivery information" icon={deliveryIcon}>
                    <HoursList rows={deliveryRows} />
                </InfoCard>

                <InfoCard title="Contact information" icon={contactIcon}>
                    <p className="text-base leading-7 lg:text-[15px] lg:leading-10">
                        If you have allergies or other dietary restrictions, please contact the restaurant.
                        The restaurant will provide food-specific information upon request.
                    </p>

                    <p className="mt-4 font-bold">Phone number</p>
                    <a href={`tel:${contact.phone.replace(/[^+\d]/g, "")}`} className="text-lg">
                        {contact.phone}
                    </a>

                    <p className="mt-4 font-bold">Website</p>
                    <a href={contact.website} target="_blank" rel="noreferrer" className="text-lg">
                        {contact.website}
                    </a>
                </InfoCard>

                <InfoCard title="Operational Times" icon={clockIcon} dark>
                    <HoursList rows={openingRows} />
                </InfoCard>
            </div>
        </section>
    )
}