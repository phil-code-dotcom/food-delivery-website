
export default function OrderUkCard( { image, heading="", text="" , theme="default"} ) {
    return(
        <>
            <div className="flex flex-col rounded-[12px]">
                <img src={image} alt={heading} />

                <div className={`${theme === "default" ? "bg-[#03081F]" : "max-md:bg-white bg-[#F5F5F5] border border-[#EFEFEF]"} py-2 px-4 rounded-b-[12px]`}>

                    <h6 className={`font-bold text-[13px] md:text-[18px] ${theme === "default" ? "text-[#FC8A06]" : "text-[#FC8A06] md:text-[#03081F]"} `}>{heading}</h6>
                    <p className={`font-normal text-[13px] ${theme === "default" ? "text-white" : "text-[#03081F] md:text-[#FC8A06]"}`}>{text}</p>
                </div>
            </div>
        </>
    );
}