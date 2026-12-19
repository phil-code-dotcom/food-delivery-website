
export default function Button({ variant = "noBg", value, icon, theme = "default", ...rest }) {
    const styles = {
        noBg: "font-medium text-lg",
        orangeBg: "py-2 px-6 rounded-full bg-brand text-white text-lg font-medium",
        wideOrange: "py-3 px-12 rounded-full bg-brand text-white text-lg font-medium",
        withPic: "p-3 flex items-center gap-1 bg-ink text-white font-medium text-lg rounded-full",
        tab: "px-6 py-3 rounded-full text-sm text-ink",
        tabActive: "px-6 py-3 rounded-full border border-brand text-brand text-sm",
        orangeSm: "rounded-full bg-brand px-5 md:px-13 py-1 md:py-4 text-[11px] md:text-[18px] font-medium text-white",
        faq: `text-center text-[18px] font-bold text-black ${theme === "default" ? "lg:text-white" : "lg:text-[#03081F]"} max-w-[352px]`,
        faqActive: "rounded-full bg-[#FC8A06] px-8 py-3 text-center text-[18px] font-bold text-black",
        faqTab: "px-6 py-3 rounded-full text-[16px] text-black",
        faqTabActive: "px-6 py-3 rounded-full border border-brand text-black text-[16px] font-bold",
        orangeSmFooter: "rounded-full bg-brand px-5 md:px-13 py-1 md:py-4 md:text-[18px] font-medium text-white h-full min-h-[59px] min-w-[171px]",
        cat: `px-2 py-1 text-[21px] font-bold ${theme==="default" ? "text-white" : "text-black"}`,
        catActive: "rounded-full bg-ink px-5 py-1 text-[21px] font-bold text-white"
    }

    return (
        <button className={styles[variant]} {...rest}>
            {icon && <img src={icon} alt="" className="w-[30px]" />}
            {value}
        </button>
    )
}