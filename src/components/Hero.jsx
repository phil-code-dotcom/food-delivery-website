import TopBar from "./TopBar.jsx";
import NavBar from "./Navbar.jsx";
import NotificationCard from "./NotificationCard.jsx";
import Button from "./Button.jsx";
import woman from "../assets/woman-with-burger.svg";
import ghost from "../assets/woman-with-burger-blur.svg";
import nextArrow from "../assets/Next page.svg"

const notifications = [
    { step: 1, title: "We've Received your order!", message: "Awaiting Restaurant acceptance", offset: "" },
    { step: 2, title: "Order Accepted! ✅", message: "Your order will be delivered shortly", offset: "ml-14" },
    { step: 3, title: "Your rider's nearby 🎉", message: "They're almost there - get ready!", offset: "ml-7" },
]

export default function Hero() {
    return (
        <>
            <TopBar />
            <NavBar />

            <section className="relative overflow-hidden rounded-2xl bg-ink">
                <div className="hidden md:block absolute bottom-0 right-0 h-[90%] w-[55%] rounded-tl-[700px] bg-brand" />
                <img src={ghost} alt="" className="hidden xl:flex absolute bottom-0 left-[18%] h-[85%]" />
                <img src={woman} alt="Smiling woman holding a slice of pizza" className="hidden xl:flex absolute bottom-0 left-[43%] h-[90%]" />

                <div className="relative grid md:min-h-[600px] md:grid-cols-2 items-center px-7 py-7 md:px-16 md:py-12 max-md:text-center">
                    <div>
                        <p className="text-white md:text-[16px]">Order Restaurant food, takeaway and groceries.</p>
                        <h1 className="mt-4 text-4xl md:text-[54px] leading-[66px] font-semibold leading-tight text-white">
                            Feast Your Senses,
                            <span className="block text-brand">Fast and Fresh</span>
                        </h1>

                        <form className="mt-7 md:mt-12" onSubmit={(e) => e.preventDefault()}>
                            <label htmlFor="postcode" className="text-sm text-white">
                                Enter a postcode to see what we deliver
                            </label>
                            <div className="relative mt-2 max-w-[460px]">
                                <input
                                    id="postcode"
                                    type="text"
                                    placeholder="e.g. EC4R 3TE"
                                    className="h-[52px] w-full rounded-full bg-white px-6 outline-none"
                                />
                                <div className="hidden md:flex absolute right-0 top-1/2 -translate-y-1/2">
                                    <Button variant="wideOrange" value="Search" type="submit" />
                                </div>

                                <div className="flex md:hidden absolute right-0 top-1/2 -translate-y-1/2">
                                    <div className="rounded-full flex items-center justify-center bg-[#FC8A06] p-2">
                                        <img src={nextArrow} alt="next arrow" className="w-34px"/>
                                    </div>
                                </div>
                            </div>
                        </form>
                    </div>

                    <div className="hidden md:flex flex-col items-start gap-10 justify-self-end">
                        {notifications.map(({ step, title, message, offset }) => (
                            <NotificationCard
                                key={step}
                                step={step}
                                title={title}
                                message={message}
                                className={offset}
                            />
                        ))}
                    </div>
                </div>
            </section>
        </>
    )
}


// export default function Hero() {
//     return (
//         <section className="relative overflow-hidden rounded-2xl bg-ink">
//             <div className="absolute bottom-0 right-0 h-[90%] w-[55%] rounded-tl-[400px] bg-brand" />
//             <img src={ghost} alt="" className="absolute bottom-0 left-[36%] h-[85%] opacity-20" />
//             <img src={woman} alt="Smiling woman holding a slice of pizza" className="absolute bottom-0 left-[44%] h-[95%]" />

//             <div className="relative grid min-h-[600px] grid-cols-2 items-center px-16 py-12">
//                 <div>
//                     <p className="text-white">Order Restaurant food, takeaway and groceries.</p>
//                     <h1 className="mt-4 text-5xl font-semibold leading-tight text-white">
//                         Feast Your Senses,
//                         <span className="block text-brand">Fast and Fresh</span>
//                     </h1>

//                     <form className="mt-12" onSubmit={(e) => e.preventDefault()}>
//                         <label htmlFor="postcode" className="text-sm text-white">
//                             Enter a postcode to see what we deliver
//                         </label>
//                         <div className="relative mt-2 max-w-[460px]">
//                             <input
//                                 id="postcode"
//                                 type="text"
//                                 placeholder="e.g. EC4R 3TE"
//                                 className="h-[52px] w-full rounded-full bg-white px-6 outline-none"
//                             />
//                             <div className="absolute right-1 top-1/2 -translate-y-1/2">
//                                 <Button variant="orangeBg" value="Search" type="submit" />
//                             </div>
//                         </div>
//                     </form>
//                 </div>

//                 <div className="flex flex-col items-start gap-10 justify-self-end">
//                     {notifications.map(({ step, title, message, offset }) => (
//                         <NotificationCard
//                             key={step}
//                             step={step}
//                             title={title}
//                             message={message}
//                             className={offset}
//                         />
//                     ))}
//                 </div>
//             </div>
//         </section>
//     )
// }