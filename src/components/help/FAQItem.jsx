import { MdExpandMore } from "react-icons/md";

const FAQItem = ({ question, answer }) => (
    <details className="bg-white border border-slate-200 rounded-lg overflow-hidden group">
        <summary className="flex justify-between items-center p-6 cursor-pointer select-none hover:bg-slate-50 transition-colors list-none">
            <span className="font-headline-sm text-headline-sm text-slate-900">{question}</span>
            <MdExpandMore className="text-slate-400 group-open:rotate-180 transition-transform text-[24px]" />
        </summary>
        <div className="px-6 pb-6 text-slate-600 font-body-md text-body-md border-t border-slate-100 pt-4">
            {answer}
        </div>
    </details>
);

export default FAQItem;
