const StatCard = ({ title, value, icon, trend, trendLabel, colorConfig }) => {
    return (
        <div className={`bg-white p-6 border border-slate-200 card-shadow rounded-xl ${colorConfig.borderLeft || ""}`}>
            <div className="flex items-center justify-between mb-4">
                <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${colorConfig.iconBg} ${colorConfig.iconText}`}>
                    {icon}
                </div>
                {trend && (
                    <span className={`text-xs font-bold px-2 py-1 rounded ${colorConfig.trendBg} ${colorConfig.trendText}`}>
                        {trend}
                    </span>
                )}
                {!trend && trendLabel && (
                    <span className="text-slate-400 text-xs font-medium">
                        {trendLabel}
                    </span>
                )}
            </div>
            <p className="text-slate-500 text-sm font-medium">{title}</p>
            <p className="text-2xl font-bold text-slate-900 mt-1">{value}</p>
        </div>
    );
};

export default StatCard;
