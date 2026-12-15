import AddCorner from "./AddCorner.jsx"

export default function MenuItemCard({ title, description, price, image }) {
    return (
        <article className="flex flex-wrap xl:flex-nowrap items-center justify-between gap-4 rounded-xl bg-white px-6 py-5 shadow-lg">
            <div className="flex-1">
                <h3 className="text-xl font-semibold leading-[23px] text-black">{title}</h3>
                <p className="mt-3 text-sm text-black leading-[25px]">{description}</p>
                <p className="mt-4 text-lg font-bold text-[#03081F]">GBP {price.toFixed(2)}</p>
            </div>

            <div className="relative size-[180px] shrink-0 overflow-hidden rounded-lg">
                <img src={image} alt={title} className="h-full w-full object-cover" />
                <AddCorner title={title} />
            </div>
        </article>
    )
}