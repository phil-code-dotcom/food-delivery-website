import OrderUkCard from "./OrderUkCard.jsx"
import food1 from "../assets/order-uk-1.svg"
import food2 from "../assets/order-uk-2.svg"
import food3 from "../assets/order-uk-3.svg"
import food4 from "../assets/order-uk-4.svg"
import food5 from "../assets/order-uk-5.svg"
import food6 from "../assets/order-uk-6.svg"

export default function OrderUk( {theme="default"} ) {

    const orderUkItems = [
        {image: food1, heading: "Burgers & Fast food", text: "21 Restaurants"},
        {image: food2, heading: "Salads", text: "32 Restaurants"},
        {image: food3, heading: "Pasta & Casuals", text: "4 Restaurants"},
        {image: food4, heading: "Pizza", text: "32 Restaurants"},
        {image: food5, heading: "Breakfast", text: "4 Restaurants"},
        {image: food6, heading: "Soups", text: "32 Restaurants"},
    ]

    return(
        <>
            <section className="max-md:bg-[#D9D9D980] max-md:py-8 max-md:-mx-4 max-md:px-4">

                <h2 className="font-bold text-[16px] md:text-[32px] md:pb-9 pb-5">
                    Order.uk Popular Categories 🤩
                </h2>

                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-4 md:pb-9">
                    {orderUkItems.map((item) => (
                        <OrderUkCard key={item.heading} image={item.image} heading={item.heading} text={item.text} theme={theme === "default" ? "default" : "light"} />
                    ))}
                </div>
            </section>
        </>
    );
}