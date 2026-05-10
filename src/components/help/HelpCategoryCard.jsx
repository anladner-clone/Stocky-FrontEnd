import { MdArrowForward } from "react-icons/md";

const HelpCategoryCard = ({ icon, title, description, colorClass, isLarge, buttonText }) => {
    const bgClass = {
        orange: "bg-orange-100 text-orange-600",
        blue: "bg-blue-100 text-blue-600",
        teal: "bg-teal-100 text-teal-600",
        purple: "bg-purple-100 text-purple-600",
    }[colorClass];

    const borderHover = "hover:border-orange-500";

    return (
        <div className={`${isLarge ? "md:col-span-2" : ""} bg-white p-8 border border-slate-200 shadow-[0px_4px_20px_rgba(15,23,42,0.05)] rounded-xl group cursor-pointer ${borderHover} transition-colors`}>
            <div className={`${bgClass} p-4 rounded-lg inline-block mb-6`}>
                <span className="text-[24px]">{icon}</span>
            </div>
            <h3 className={`${isLarge ? "font-headline-md text-headline-md" : "font-headline-sm text-headline-sm"} text-slate-900 mb-2`}>{title}</h3>
            <p className="font-body-md text-body-md text-slate-500 mb-6">{description}</p>
            {buttonText && (
                <div className="flex items-center text-orange-600 font-label-md uppercase tracking-wider font-bold">
                    {buttonText} <MdArrowForward className="ml-2 text-sm" />
                </div>
            )}
        </div>
    );
};

export default HelpCategoryCard;
