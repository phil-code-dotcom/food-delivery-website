import logo from "../assets/LOGO.svg"

export default function NotificationCard({ step, title, message, className = "" }) {
    return (
        <div className={`relative w-[270px] ${className}`}>
            <span className="absolute -top-10 right-2 text-6xl font-light text-transparent [-webkit-text-stroke:1px_white]">
                {step}
            </span>

            <div className="rounded-lg bg-white p-4 shadow-lg">
                <div className="flex items-center justify-between">
                    <img src={logo} alt="Order.uk" className="w-12" />
                    <span className="text-xs text-gray-400">now</span>
                </div>
                <p className="mt-2 text-sm font-semibold">{title}</p>
                <p className="text-xs text-gray-600">{message}</p>
            </div>
        </div>
    )
}