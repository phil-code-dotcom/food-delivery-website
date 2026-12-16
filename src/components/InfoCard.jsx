

export default function InfoCard({ title, icon, dark = false, children }) {
    return (
        <div className={`py-8 lg:py-24 ${dark ? "mx-4 mb-4 rounded-sm lg:rounded-xl bg-[#03081F] text-white lg:m-0 lg:rounded-none px-7 lg:px-10" : "text-black px-5 lg:px-10"}`}>
            <h3 className="flex items-center justify-center gap-3 text-lg font-bold justify-start lg:text-[29px]">
                <img src={icon} alt="" className="size-7" />
                <span className={`${dark ? "text-white" : "text-[#03081F]"}`}>{title}</span>
            </h3>
            <div className="mt-7">{children}</div>
        </div>
    )
}