import NotificationCard from "./NotificationCard.jsx";
import Button from "./Button.jsx";
import woman from "../assets/hero-light-woman.svg";
import noodles from "../assets/hero-light-noodles.svg";
import nextArrow from "../assets/Next page.svg";

const notifications = [
    { step: 1, title: "We've Received your order!", message: "Awaiting Restaurant acceptance", offset: "" },
    { step: 2, title: "Order Accepted! ✅", message: "Your order will be delivered shortly", offset: "ml-14" },
    { step: 3, title: "Your rider's nearby 🎉", message: "They're almost there - get ready!", offset: "ml-7" },
]

export default function HeroLight() {
    return (
        <section className="relative overflow-hidden rounded-2xl border border-neutral-300 bg-[#E2E2E2] md:bg-[#FBFBFB] mt-4">
            <div className="hidden md:block absolute bottom-0 right-0 h-[90%] w-[55%] rounded-tl-[700px] bg-[#FC8A06]" />

            <img
                src={noodles}
                alt="Woman eating noodles at a  table"
                className="hidden xl:block absolute left-[56%] top-[25%] w-[377px] rounded-lg object-cover"
            />

            <img
                src={woman}
                alt="Woman eating a slice of pizza"
                className="hidden xl:block absolute bottom-0 left-[25%] h-[90%] w-[805px]"
            />

            <div className="relative grid md:min-h-[600px] md:grid-cols-2 items-center px-7 py-7 md:px-16 md:py-12 max-md:text-center">
                <div>
                    <p className="text-ink md:text-[16px]">Order Restaurant food, takeaway and groceries.</p>
                    <h1 className="mt-4 text-4xl md:text-[54px] md:leading-[66px] font-semibold text-[#03081F]">
                        Feast Your Senses,
                        <span className="block text-[#FC8A06]">Fast and Fresh</span>
                    </h1>

                    <form className="mt-7 md:mt-12" onSubmit={(e) => e.preventDefault()}>
                        <label htmlFor="postcode" className="text-sm text-[#03081F]">
                            Enter a postcode to see what we deliver
                        </label>
                        <div className="relative mt-2 max-w-[460px]">
                            <input
                                id="postcode"
                                type="text"
                                placeholder="e.g. EC4R 3TE"
                                className="h-[52px] w-full rounded-full border border-neutral-300 bg-white px-6 outline-none"
                            />
                            <div className="hidden md:flex absolute right-0 top-1/2 -translate-y-1/2">
                                <Button variant="wideOrange" value="Search" type="submit" />
                            </div>

                            <div className="flex md:hidden absolute right-0 top-1/2 -translate-y-1/2">
                                <button
                                    type="submit"
                                    aria-label="Search"
                                    className="flex items-center justify-center rounded-full bg-brand p-2"
                                >
                                    <img src={nextArrow} alt="" className="w-[34px]" />
                                </button>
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
    );
}