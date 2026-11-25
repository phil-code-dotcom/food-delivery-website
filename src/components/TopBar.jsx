import star from "../assets/nav-star.svg";
import location from "../assets/nav-location.svg";
import shopping from "../assets/nav-Full Shopping Basket.svg";
import forwardArrow from "../assets/nav-Forward Button.svg";

export default function TopBar() {
    return(
        <>
            <section className="hidden lg:flex justify-between bg-[#FAFAFA] w-full max-h-[70px] h-full rounded-br-[12px] rounded-bl-[12px] px-10">

                <div className="flex items-center gap-3">
                    <img src={star} alt="star image" className="w-[25px] h-[25px]" />

                    <p className="font-medium text-[15px]"> Get 5% Off your first order, <span className="font-bold text-[15px] underline decoration-solid text-[#FC8A06]">Promo: ORDER5</span></p>
                </div>

                {/* Top right hand location side */}
                <div className="flex gap-5">
                    <div className="flex gap-2 items-center">
                        <img src={location} alt="" className="w-[25px] h-[25px]" />

                        <p className="font-medium text-[15px]">Regent Street, A4, A4201, London</p>

                        <p className="font-medium text-[14px] underline decoration-solid text-[#FC8A06]">Change Location</p>
                    </div>

                    <div className="max-w-[378px] w-full rounded-bl-[12px] rounded-br-[12px] bg-[#028643] text-white flex items-center">

                        <div className="py-2 px-6 border-r border-r-white">
                            <img src={shopping} alt="shopping cart" className="w-[43px]" />
                        </div>

                        <div className="py-4 px-6 border-r border-r-white">
                            <p className="font-semibold text-[16px]">23 Items</p>
                        </div>

                        <div className="py-4 px-6 border-r border-r-white">
                            <p className="font-semibold text-[16px]">GBP 79.89</p>
                        </div>

                        <div className="py-2 px-2">
                            <img src={forwardArrow} alt="forward arrow" className="w-[38px]" />
                        </div>

                    </div>
                </div>
            </section>
        </>
    )
}