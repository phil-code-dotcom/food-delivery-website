
export default function PopularRestaurantsCard( { image, text="" } ) {
    return(
        <>
            <div className="flex flex-col rounded-[12px] max-md:min-w-[122px] max-md:h-full">
                <img src={image} alt={text} className="w-full"/>

                <div className="bg-[#FC8A06] py-2 md:py-4 rounded-b-[12px] flex items-center justify-center h-full">

                    <p className="font-bold text-[13px] md:text-[18px] text-white text-center">{text}</p>
                </div>
            </div>
        </>
    );
}