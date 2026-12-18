import { contact, branch } from "../data/restaurantInfo.js"
import mapImage from "../assets/map.svg"
import pinIcon from "../assets/map-pin-icon.svg"

export default function RestaurantMap() {
    return (
        <section className="mb-18">
            <div className="relative overflow-hidden rounded-xl lg:h-[659px]">
                <img
                    src={mapImage}
                    alt={`Map showing ${branch.name} ${branch.area}`}
                    className="absolute inset-0 h-full w-full object-cover opacity-90"
                />

                <div className="relative mx-5 my-16 rounded-xl bg-[#03081FF7] px-7 py-10 text-white lg:absolute lg:left-[8%] lg:top-12 lg:bottom-22 lg:m-0 lg:w-[466px] lg:px-10 lg:py-22">
                    <h2 className="text-2xl font-bold lg:text-[32px]">{branch.name}</h2>
                    <p className="text-lg font-semibold text-brand lg:text-[22px]">{branch.area}</p>

                    <p className="mt-5 text-sm lg:mt-8 lg:text-base">{branch.address}</p>

                    <p className="mt-4 text-base font-bold lg:mt-6">Phone number</p>
                    <a href={`tel:${contact.phone.replace(/[^+\d]/g, "")}`} className="text-2xl text-brand">
                        {contact.phone}
                    </a>

                    <p className="mt-4 text-base font-bold lg:mt-6">Website</p>
                    <a href={contact.website} target="_blank" rel="noreferrer" className="text-2xl text-brand">
                        {contact.website}
                    </a>
                </div>

                <div className="hidden lg:flex absolute right-24 top-[34%] items-center">
                    <div className="rounded-lg bg-white py-3 pl-5 pr-10 text-[16px] shadow-md w-[200px]">
                        <p className="font-bold text-[#03081F]">{branch.name}</p>
                        <p className="text-ink">{branch.area}</p>
                    </div>
                    <div className="absolute -top-4 -right-4 grid size-16 place-items-center rounded-full bg-[#03081F]">
                        <img src={pinIcon} alt="" className="w-[45px]" />
                    </div>
                </div>
            </div>
        </section>
    )
}