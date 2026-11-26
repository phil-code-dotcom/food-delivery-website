
export default function DealCard({ name, discount, image }) {
    return (
        <article className="relative w-32 shrink-0 lg:w-auto">
            <img
                src={image}
                alt={name}
                className="h-[120px] w-full rounded-xl object-cover lg:h-[325px]"
            />

            <span className="absolute right-2 top-0 rounded-b-lg bg-ink px-3 py-2 text-sm font-semibold text-white lg:right-4 lg:px-5 lg:py-3 lg:text-[18px]">
                -{discount}%
            </span>

            <div className="pt-3 lg:absolute lg:bottom-0 lg:left-0 lg:w-full lg:rounded-b-xl lg:bg-linear-to-t lg:from-ink/80 lg:to-transparent lg:p-6">
                <p className="text-sm md:text-[18px] font-medium text-brand">Restaurant</p>
                <h3 className="font-bold text-ink text-[14px] lg:text-[24px] leading-[17px] lg:text-white">{name}</h3>
            </div>
        </article>
    )
}