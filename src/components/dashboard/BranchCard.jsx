const BranchCard = ({ name, address, status, capacity, skus, colorConfig }) => {
    return (
        <div className={`p-4 border border-slate-100 rounded-lg hover:border-secondary-container transition-colors group ${colorConfig.borderLeft || ""}`}>
            <div className="flex items-start justify-between mb-3">
                <div>
                    <h4 className="font-bold text-slate-900 group-hover:text-secondary">{name}</h4>
                    <p className="text-xs text-slate-500">{address}</p>
                </div>
                <span className={`px-2 py-1 text-[10px] font-bold uppercase rounded ${colorConfig.statusBg} ${colorConfig.statusText}`}>
                    {status}
                </span>
            </div>
            <div className="flex items-center gap-4 mt-4">
                <div className="flex-1">
                    <div className="flex justify-between text-[10px] text-slate-400 mb-1">
                        <span>Capacidad</span>
                        <span>{capacity}%</span>
                    </div>
                    <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
                        <div className={`${colorConfig.barColor} h-full`} style={{ width: `${capacity}%` }}></div>
                    </div>
                </div>
                <div className="text-right">
                    <p className="text-xs font-bold text-slate-900">{skus}</p>
                    <p className="text-[10px] text-slate-400">SKUs</p>
                </div>
            </div>
        </div>
    );
};

export default BranchCard;
