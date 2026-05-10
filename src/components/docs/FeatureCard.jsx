const FeatureCard = ({ icon, title, description, isOrange }) => {
    const iconBg = isOrange ? "bg-orange-50 text-orange-600 group-hover:bg-orange-600" : "bg-secondary-container/10 text-secondary group-hover:bg-secondary";
    return (
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-[0px_4px_20px_rgba(15,23,42,0.05)] hover:border-secondary-container transition-colors group">
            <div className={`w-10 h-10 rounded-lg flex items-center justify-center mb-4 group-hover:text-white transition-all ${iconBg}`}>
                <span className="text-[20px]">{icon}</span>
            </div>
            <h3 className="font-headline-sm text-headline-sm text-slate-900 mb-2">{title}</h3>
            <p className="text-body-md text-slate-500">{description}</p>
        </div>
    );
};

export default FeatureCard;
