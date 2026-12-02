import Button from "./Button.jsx"

export default function PartnerCard({ image, tab, label, title }) {
    return (
        <article className="relative h-[223px] md:h-[425px] overflow-hidden rounded-xl">
            <img src={image} alt="" className="absolute inset-0 h-full w-full object-cover" />
            {/* <div className="absolute inset-0 bg-linear-to-r from-ink/80 to-transparent" /> */}

            <span className="absolute left-8 md:left-13 top-0 rounded-b-[4px] md:rounded-b-[12px] bg-white px-3 md:px-8 py-1 md:py-3 text-[13px] md:text-[18px] font-bold text-ink">
                {tab}
            </span>

            <div className="absolute bottom-7 md:bottom-8 left-8 md:left-13">
                <p className="text-[16px] md:text-[18px] font-medium text-brand">{label}</p>
                <h3 className="text-[24px] md:text-[44px] font-bold text-white">{title}</h3>
                <div className="md:mt-3">
                    <Button variant="orangeSm" value="Get Started" />
                </div>
            </div>
        </article>
    )
}