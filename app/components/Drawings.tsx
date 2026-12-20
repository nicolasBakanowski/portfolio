/**
 * Dibujos de línea del mundo de cada proyecto: el camión de AyreFren, el auto
 * de Lubrix, la moto de reparto de VueltaBuena, la cama de DOZZZE, la entrada
 * de Clubber y la ventana del navegador de los sitios web.
 */

type Props = { className?: string };

const stroke = {
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 2,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
};

export const Truck = ({ className }: Props) => (
    <svg viewBox="0 0 220 90" className={className} aria-hidden="true">
        <g {...stroke}>
            <rect x="4" y="14" width="128" height="56" />
            <path d="M132 30h40l22 22v18h-62z" />
            <path d="M146 36h22l14 16h-36z" />
            <circle cx="36" cy="74" r="11" />
            <circle cx="96" cy="74" r="11" />
            <circle cx="174" cy="74" r="11" />
            <path d="M16 70h8M48 70h36M108 70h54M186 70h8" />
        </g>
    </svg>
);

export const Car = ({ className }: Props) => (
    <svg viewBox="0 0 170 70" className={className} aria-hidden="true">
        <g {...stroke}>
            <path d="M6 48v-12l22-6 22-20h58l26 20 26 6v12" />
            <path d="M56 14l-14 16h44V14zM96 14v16h30l-20-16z" />
            <circle cx="40" cy="52" r="11" />
            <circle cx="132" cy="52" r="11" />
            <path d="M6 52h22M52 52h68M144 52h20" />
        </g>
    </svg>
);

export const Moto = ({ className }: Props) => (
    <svg viewBox="0 0 130 80" className={className} aria-hidden="true">
        <g {...stroke}>
            <circle cx="24" cy="58" r="16" />
            <circle cx="106" cy="58" r="16" />
            <path d="M24 58l26-4 22-20h18l16 24M72 34l-8-14h-10M90 34l8-12h12" />
            <rect x="30" y="14" width="30" height="26" />
            <path d="M40 40l-6 14" />
        </g>
    </svg>
);

export const Bed = ({ className }: Props) => (
    <svg viewBox="0 0 170 90" className={className} aria-hidden="true">
        <g {...stroke}>
            <path d="M8 20v62M162 52v30M8 64h154M8 52h154" />
            <rect x="18" y="34" width="40" height="18" />
            <path d="M64 52V40h86q12 0 12 12" />
        </g>
    </svg>
);

export const Ticket = ({ className }: Props) => (
    <svg viewBox="0 0 170 90" className={className} aria-hidden="true">
        <g {...stroke}>
            <path d="M8 14h154v22a10 10 0 0 0 0 20v22H8V56a10 10 0 0 0 0-20z" />
            <path d="M118 18v8M118 34v8M118 50v8M118 66v8" />
            <path d="M26 34h70M26 48h50M26 62h30" />
        </g>
    </svg>
);

export const Browser = ({ className }: Props) => (
    <svg viewBox="0 0 170 110" className={className} aria-hidden="true">
        <g {...stroke}>
            <rect x="6" y="6" width="158" height="98" />
            <path d="M6 24h158" />
            <circle cx="18" cy="15" r="3" />
            <circle cx="30" cy="15" r="3" />
            <path d="M20 44h80M20 58h56M20 82h36" />
            <rect x="112" y="40" width="40" height="50" />
        </g>
    </svg>
);

export const DRAWINGS = { truck: Truck, car: Car, moto: Moto, bed: Bed, ticket: Ticket, browser: Browser };
export type Cover = keyof typeof DRAWINGS;
