import { NavLink } from "react-router-dom";
import type { FC, SVGProps } from "react";
import { useState } from "react";
import "./sidebar.css";
import sukaKasirLogo from "../assets/sukakasir-logo.svg"
import SideHomeIcon from "../assets/SideHomeIcon.svg?react"
import SideScanIcon from "../assets/SideScanIcon.svg?react"
import SideHistoryIcon from "../assets/SideHistoryTransaction.svg?react"

type MenuItem = {
    label: string;
    icon: FC<SVGProps<SVGSVGElement>>;
    to: string;
};

const menus: MenuItem[] = [
    { label: "Home", icon: SideHomeIcon, to: "/" },
    { label: "Scan", icon: SideScanIcon, to: "/scan" },
    { label: "History Transaction", icon: SideHistoryIcon, to: "/history_transaction" },
];


export default function Sidebar() {
    const [open, setOpen] = useState(true);

    return (
        <aside className={`sidebar ${open ? "open" : "closed"} background padding box-shadow`}>
            <div className="row">
                <img src={sukaKasirLogo} alt="" style={{ width: 32, height: 32 }} />
                <div className="spacer"></div>
                <button className="toggle type-body" onClick={() => setOpen(!open)}>
                    {open ? "←" : "→"}
                </button>
            </div>
            <div className="type-body-sm" style={{ color: "var(--color-text-muted)" }}>
                {open ? <div>Menu Utama</div> : <div>Menu</div>}
            </div>

            <nav>
                {menus.map((m) => (
                    <div >
                        <NavLink key={m.to} to={m.to} className={({ isActive }) =>
                            `type-body-sm  sideButton ${isActive ? "closedpage" : "openpage"} ${open ? "open" : "closed"}`
                        } style={{ textDecoration: "none", gap:8}}>
                            <m.icon width={20} height={20} />
                            {open && <span>{m.label}</span>}
                        </NavLink>
                    </div>
                ))}
            </nav>
        </aside>
    );
}