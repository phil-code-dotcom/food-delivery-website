import forwardArrow from "../assets/forward-arr.svg"

function Dropdown({ value, onChange, options, prefix = "", bordered = false }) {
    return (
        <div className={`relative flex items-center ${bordered ? "border border-neutral-300 bg-[#F6F6F6] rounded-full py-2 p-4" : "gap-5"
            }`}>
            <select
                value={value}
                onChange={(e) => onChange(e.target.value)}
                className={`appearance-none rounded-full py-2 p-4 text-[16px] font-normal text-black outline-none `}
            >
                {options.map((option) => (
                    <option key={option} value={option}>
                        {`${prefix}${option}`}
                    </option>
                ))}
            </select>
            {/* <ChevronDown
                size={22}
                className="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2 rounded-full bg-neutral-300 p-0.5"
            /> */}
            <img src={forwardArrow} alt="" />
        </div>
    )
}

export default Dropdown;