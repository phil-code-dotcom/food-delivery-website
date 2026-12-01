
import logo from "../assets/LOGO.svg"
import couple from "../assets/couple.svg"
import appStore from "../assets/app-store-badges.svg"

export default function PersonalizedOrder() {
    return (
        <>
            <section className="relative hidden xl:flex min-h-[500px] items-center justify-end rounded-[12px] bg-neutral-200 pr-12 mt-13">

                <img
                    src={couple}
                    alt="Two people ordering food on their phones"
                    className="absolute bottom-0 left-[0.5%] z-10 h-[108%] opacity-20"
                />

                <img
                    src={couple}
                    alt="Two people ordering food on their phones"
                    className="absolute bottom-0 left-[2%] z-10 h-[108%] "
                />

                <div className="w-1/2 text-center">
                    <h2 aria-label="Ordering is more" className="flex items-center justify-center text-[68px] font-bold text-[#03081F] tracking-[-6%]">
                        <img src={logo} alt="" className="w-[238px]" />
                        <span className="pt-2">ing is more</span>
                    </h2>

                    <p className=" mt-1 bg-ink pl-8 text-[54px] tracking-[-6%] font-medium text-white rounded-[120px]">
                        <span className="text-brand underline">Personalised</span> & Instant
                    </p>

                    <p className="text-[24px] tracking-[-6%] font-normal my-5">
                        Download the Order.uk app for faster ordering
                    </p>

                    <img src={appStore} alt="app store badges" className="pl-43 w-[462px]" />
                </div>
            </section>

            {/* for the mobile view */}

            <section className="flex xl:hidden flex-col items-center gap-5 bg-neutral-200 rounded-[12px] pt-13">

                <div className="text-center">
                    <h2 aria-label="Ordering is more" className="flex items-center justify-center text-[32px] font-bold text-[#03081F] tracking-[-6%]">
                        <img src={logo} alt="" className="w-[110px]" />
                        <span className="pt-2">ing is more</span>
                    </h2>

                    <p className=" mt-1 text-[24px] tracking-[-6%] font-medium text-[#03081F]">
                        <span className="text-brand underline">Personalised</span> & Instant
                    </p>

                    <p className="text-[16px] tracking-[-6%] font-normal my-5">
                        Download the Order.uk app for faster ordering
                    </p>

                    <img src={appStore} alt="app store badges" className="w-[284px]" />
                </div>

                <div className="pr-2 relati">
                    <img
                        src={couple}
                        alt="Two people ordering food on their phones"
                        className="w-[322px] "
                    />
                </div>

            </section>
        </>
    )
}