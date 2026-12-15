import MenuItemCard from "./MenuItemCard.jsx"

export default function MenuSection({ title, items }) {
    return (
        <section className="mx-auto max-w-[1528px] pb-23">
            <h2 className={`text-[44px] font-bold ${title === "Burgers" ?  "text-black" : "text-[#FC8A06]"}`}>{title}</h2>

            <div className="mt-6 grid grid-cols-3 gap-5">
                {items.map((item) => (
                    <MenuItemCard
                        key={item.id}
                        title={item.title}
                        description={item.description}
                        price={item.price}
                        image={item.image}
                    />
                ))}
            </div>
        </section>
    )
}