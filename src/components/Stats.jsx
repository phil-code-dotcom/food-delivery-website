const stats = [
    { id: 1, value: 546, label: "Registered Riders" },
    { id: 2, value: 789900, label: "Orders Delivered" },
    { id: 3, value: 690, label: "Restaurants Partnered" },
    { id: 4, value: 17457, label: "Food items" },
]

export default function Stats() {
    return (
        <section className="md:my-12 grid grid-cols-1 md:grid-cols-2 gap-y-6 rounded-xl bg-[#FC8A06] py-12 text-center text-white lg:grid-cols-4 max-md:divide-y max-md:px-28 xl:divide-x lg:divide-[#D9D9D9] max-md:gap-y-15 max-md:pt-20">
            {stats.map(({ id, value, label }) => (
                <div key={id} className="flex flex-col items-center gap-3">
                    <p className="text-[54px] leading-[38px] font-light max-md:-mx-10">{value.toLocaleString("en-GB")}+</p>
                    <p className="text-[18px] font-bold leading-[38px] max-md:mb-10 max-md:-mx-10">{label}</p>
                </div>
            ))}
        </section>
    )
}