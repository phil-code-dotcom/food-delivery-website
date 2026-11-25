
export default function Button( { variant="noBg", value, icon } ) {
    const styles = {
        noBg: "border-none font-medium text-[18px]",
        orangeBg: "py-2 px-6 rounded-[120px] bg-[#FC8A06] text-white text-[18px] font-medium",
        withPic: "p-3 flex items-center gap-1 bg-[#03081F] text-white font-medium text-[18px] text-white rounded-[120px]"
    }
    return(
        <>
            <button className={styles[variant]}>
                <img src={icon} alt={icon} className="w-[30px]"/>
                {value}
            </button>
        </>
    )
}