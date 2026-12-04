import { useState } from "react"
import Button from "./Button.jsx"
import StepCard from "./StepCard.jsx"
import placeOrder from "../assets/place-order.svg"
import trackProgress from "../assets/track-progress.svg"
import getOrder from "../assets/get-order.svg"

const tabs = ["Frequent Questions", "Who we are?", "Partner Program", "Help & Support"]

const faqs = [
    {
        id: 1,
        question: "How does Order.UK work?",
        steps: [
            { id: 1, title: "Place an Order!", image: placeOrder, text: "Place order through our website or Mobile app" },
            { id: 2, title: "Track Progress", image: trackProgress, text: "You can track your order status with delivery time" },
            { id: 3, title: "Get your Order!", image: getOrder, text: "Receive your order at a lightning fast speed!" },
        ],
        answer: "Order.UK simplifies the food ordering process. Browse through our diverse menu, select your favorite dishes, and proceed to checkout. Your delicious meal will be on its way to your doorstep in no time!",
    },
    { id: 2, question: "What payment methods are accepted?", steps: [], answer: "" },
    { id: 3, question: "Can I track my order in real-time?", steps: [], answer: "" },
    { id: 4, question: "Are there any special discounts or promotions available?", steps: [], answer: "" },
    { id: 5, question: "Is Order.UK available in my area?", steps: [], answer: "" },
]

export default function AboutUs( {theme="default"} ) {
    const [activeTab, setActiveTab] = useState("Frequent Questions")
    const [activeFaq, setActiveFaq] = useState(1)

    const current = faqs.find((faq) => faq.id === activeFaq)

    return (
        <section className="rounded-2xl lg:bg-neutral-100 pb-12 lg:px-19 lg:pt-24 lg:pb-18">
            <div className="flex items-center justify-center lg:justify-between">
                <h2 className="text-2xl font-bold text-black lg:text-[32px]">Know more about us!</h2>

                <div className="hidden items-center gap-2 lg:flex">
                    {tabs.map((tab) => (
                        <Button
                            key={tab}
                            variant={tab === activeTab ? "faqTabActive" : "faqTab"}
                            value={tab}
                            onClick={() => setActiveTab(tab)}
                        />
                    ))}
                </div>
            </div>

            <div className={`mt-8 flex flex-col lg:mt-10 lg:grid lg:grid-cols-[1fr_1.7fr] lg:rounded-xl ${theme === "default" ? "lg:bg-ink" : "bg-white" }  lg:pt-7 lg:pl-5`}>
                <div className="flex flex-col items-center gap-6 lg:gap-8 lg:border-r lg:border-white/10 lg:px-10 lg:py-12">
                    {faqs.map((faq) => (
                        <Button
                            key={faq.id}
                            variant={faq.id === activeFaq ? "faqActive" : "faq"}
                            theme={theme === "default" ? "default" : "light"}
                            value={faq.question}
                            onClick={() => setActiveFaq(faq.id)}
                        
                        />
                    ))}
                </div>

                <div className="mt-8 flex flex-col items-center rounded-xl bg-ink px-5 py-8 lg:mt-0 lg:rounded-none lg:bg-transparent lg:py-12 lg:pl-10 lg:pr-5">
                    {current.steps.length > 0 && (
                        <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
                            {current.steps.map((step) => (
                                <StepCard
                                    key={step.id}
                                    title={step.title}
                                    image={step.image}
                                    text={step.text}
                                />
                            ))}
                        </div>
                    )}

                    <p className={`mt-7 max-w-[500px] text-center text-[16px] ${theme === "default" ? "text-white" : "text-[#03081F]"}`}>
                        {current.answer}
                    </p>
                </div>
            </div>
        </section>
    )
}