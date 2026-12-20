import React from "react";

interface CompanyCardProps {
    company: string;
    fallback?: string;
}

const CompanyCard: React.FC<CompanyCardProps> = ({ company, fallback = "Freelance / Personal" }) => {
    return (
        <div className="bg-slate-950/85 border border-ciberblue/60 p-4 rounded-2xl shadow-[0_0_20px_#38bdf840] text-white w-full max-w-sm">
            <p className=" text-xl font-[Orbitron] text-ciberblue">{company || fallback}</p>
        </div>
    );
};

export default CompanyCard;
