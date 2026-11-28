
export default function OrderUkCard( { image, heading="", text="" } ) {
    return(
        <>
            <div className="flex flex-col rounded-[12px]">
                <img src={image} alt={heading} />

                <div className="bg-[#03081F] py-2 px-4 rounded-b-[12px]">

                    <h6 className="font-bold text-[13px] md:text-[18px] text-[#FC8A06]">{heading}</h6>
                    <p className="font-normal text-[13px] text-white">{text}</p>
                </div>
            </div>
        </>
    );
}