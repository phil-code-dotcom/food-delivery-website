export default function FooterLinkList({ title, links }) {
    return (
        <div className="max-md:pl-5">
            <h3 className="text-[18px] font-bold text-[#03081F]">{title}</h3>
            <ul className="mt-4 flex flex-col gap-4">
                {links.map((link) => (
                    <li key={link}>
                        <a href="#" className="text-[15px] text-black underline">
                            {link}
                        </a>
                    </li>
                ))}
            </ul>
        </div>
    )
}