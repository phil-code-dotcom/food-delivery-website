import Button from "./Button.jsx"
import FooterLinkList from "./FooterLinkList.jsx"
import appStore from "../assets/app-store-badges.svg"
import logo from "../assets/logo-footer.svg"
import facebook from "../assets/facebook.svg"
import instagram from "../assets/instagram.svg"
import tiktok from "../assets/tiktok.svg"
import snapchat from "../assets/snapchat.svg"

const legalLinks = ["Terms and conditions", "Privacy", "Cookies", "Modern Slavery Statement"]
const importantLinks = ["Get help", "Add your restaurant", "Sign up to deliver", "Create a business account"]
const bottomLinks = ["Privacy Policy", "Terms", "Pricing", "Do not sell or share my personal information"]

const socials = [
    { id: 1, label: "Facebook", icon: facebook, href: "#" },
    { id: 2, label: "Instagram", icon: instagram, href: "#" },
    { id: 3, label: "TikTok", icon: tiktok, href: "#" },
    { id: 4, label: "Snapchat", icon: snapchat, href: "#" },
]

export default function Footer() {
    return (
        <footer>
            <div className="bg-neutral-200">
                <div className="mx-auto grid max-w-[1528px] gap-10 px-7 md:px-20 py-15 pt-13 md:pt-23 lg:grid-cols-[1fr_1.5fr_0.5fr_0.5fr] max-md:mt-17">
                    <div>
                        <img src={logo} alt="Order.uk" className="h-[66px]" />
                        <div className="mt-7">
                            <img src={appStore} alt="" className="w-[361px]"/>
                        </div>
                        <p className="mt-5 max-w-[311px] text-[15px] text-black">
                            Company # 490039-445, Registered with House of companies.
                        </p>
                    </div>

                    <div className="md:pl-19">
                        <h3 className="text-[18px] font-bold text-[#03081F]">Get Exclusive Deals in your Inbox</h3>

                        <form className="relative mt-5 h-[59px]" onSubmit={(e) => e.preventDefault()}>
                            <label htmlFor="newsletter-email" className="sr-only">
                                Email address
                            </label>
                            <input
                                id="newsletter-email"
                                type="email"
                                placeholder="youremail@gmail.com"
                                className="h-full w-full rounded-full bg-neutral-300 pl-4 pr-28 text-xs outline-none"
                            />
                            <div className="absolute right-1 top-1/2 -translate-y-1/2">
                                <Button variant="orangeSmFooter" value="Subscribe" type="submit"/>
                            </div>
                        </form>

                        <p className="mt-3 text-[13px] text-[#03081F] ml-5">
                            We won't spam, read our <a href="#" className="underline">email policy</a>
                        </p>

                        <div className="mt-5 flex gap-4 ml-5">
                            {socials.map(({ id, label, icon: icon, href }) => (
                                <a key={id} href={href} aria-label={label} className="text-ink">
                                    <img src={icon} alt="" className="w-45px]" />
                                </a>
                            ))}
                        </div>
                    </div>

                    <FooterLinkList title="Legal Pages" links={legalLinks} />
                    <FooterLinkList title="Important Links" links={importantLinks} />
                </div>
            </div>

            <div className="bg-[#03081F]">
                <div className="mx-auto flex max-w-[1528px] flex-col gap-3 px-7 md:px-20 py-6 text-[15px] text-white lg:flex-row lg:items-center lg:justify-between">
                    <p className="max-md:text-center">Order.uk Copyright 2024, All Rights Reserved.</p>
                    <ul className="hidden md:flex flex-wrap gap-8">
                        {bottomLinks.map((link) => (
                            <li key={link}>
                                <a href="#">{link}</a>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </footer>
    )
}