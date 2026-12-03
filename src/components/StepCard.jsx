export default function StepCard({ title, image, text }) {
    return (
        <article className="flex flex-col items-center rounded-[12px] bg-[#D9D9D9] px-4 py-6 text-center max-lg:w-[238px]">
            <h3 className="text-[18px] font-bold text-[#03081F]">{title}</h3>
            <img src={image} alt="" className="my-4 h-20" />
            <p className="text-[16px] text-black font-medium leading-[25px] tracking-[-2%]">{text}</p>
        </article>
    )
}