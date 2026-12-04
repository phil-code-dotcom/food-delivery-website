import logo from "../assets/LOGO.svg";
import profile from "../assets/nav-profile.png";
import Button from "./Button.jsx";
import hamburger from "../assets/hamburger.svg";
import profileIcon from "../assets/nav-profile-pic.svg";
import navCart from "../assets/nav-cart-mobile.svg";
import navLocation from "../assets/nav-location.svg";

export default function NavBar({ theme = "default" }) {
    const links = ["Browse Menu", "Special Offers", "Restaurants", "Track Order"]
    return (
        <>

            <nav className="hidden lg:flex justify-between items-center py-7">
                <img src={logo} alt={logo} className="w-[215px]" />

                <div className="flex gap-10 items-center">

                    <Button variant="orangeBg" value={"Home"} />

                    <ul className="flex items-center gap-13">
                        {links.map((link) => (
                            <li key={link}>
                                <Button value={link} />
                            </li>
                        ))}
                    </ul>

                    <Button variant={"withPic"} value={"Login/Signup"} icon={profile} />
                </div>
            </nav>

            {/* Nav for the mobile */}

            <section className="block lg:hidden">
                <nav className="flex justify-between py-2">
                    <img src={logo} alt={logo} className="w-[154px]" />
                    <img src={hamburger} alt={hamburger} className="w-[65px]" />
                </nav>

                <div className="flex -mx-4">

                    {theme === "default" ? (
                        <div className="flex items-center justify-center py-3.5 gap-3 bg-[#FC8A06] w-full">
                            <img src={profileIcon} alt={profileIcon} className="w-[44px] rounded-full" />
                            <p className="font-semibold text-[14px]">Aycan</p>
                        </div>
                    ) : (
                        <div className="flex items-center justify-center py-3.5 gap-3 bg-[#E9E9E9] w-full">
                            <img src={profileIcon} alt={profileIcon} className="w-[44px] rounded-full" />
                            <div className="flex flex-col gap-0">
                                <p className="font-semibold text-[14px] text-[#FC8A06]">Aycan</p>
                                <p className="font-normal text-[13px] text-[#03081F] underline">My Account</p>
                            </div>
                        </div>
                    )}

                    <div className="flex items-center justify-center py-3.5 gap-3 bg-[#028643] w-full">
                        <img src={navCart} alt={navCart} className="w-[45px]" />
                        <p className="font-semibold text-[16px] text-white">GBP 79.89</p>
                    </div>
                </div>

                <div className="flex items-center justify-end gap-2 my-3 w-full">
                    <img src={navLocation} alt="location" className="w-[25px]" />
                    <p className="font-normal text-[14px]">Lution Street, N4G-00....</p>
                </div>
            </section>
        </>
    )
}