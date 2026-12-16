

export default function HoursList({ rows }) {
    return (
        <ul className="flex flex-col gap-3 text-sm lg:gap-4 lg:text-[15px]">
            {rows.map(({ label, value }) => (
                <li key={label}>
                    <span className="font-bold">{label}:</span> {value}
                </li>
            ))}
        </ul>
    )
}