import "./Mode.css"
import RestockModeIcon from "../../../assets/RestockModeIcon.svg?react";
import CashierModeIcon from "../../../assets/CashierModeIcon.svg?react";
import type { ModeKey } from "../types"

type Props = {
    value: ModeKey;
    onChange: (mode: ModeKey) => void;
};

function Mode({ 
    value, 
    onChange 
}: Props) {

    return (
        <div className="container mode">
            <div className="row">
                <button
                    className={value === "sales" ? "mode is-activate" : "mode"}
                    onClick={() => onChange("sales")}>
                    <div className="row">
                        <CashierModeIcon
                            className={value === "sales" ? "icon is-activate" : "icon"}>
                        </CashierModeIcon>
                        <div className="type-body-sm">
                            Mode Penjulanan
                        </div>
                    </div>
                </button>
                <button
                    className={value === "restock" ? "mode is-activate" : "mode"}
                    onClick={() => onChange("restock")}>
                    <div className="row">
                        <RestockModeIcon
                            className={value === "restock" ? "icon is-activate" : "icon"}>
                        </RestockModeIcon>
                        <div className="type-body-sm">
                            Mode Restock
                        </div>
                    </div>
                </button>
            </div>
        </div>
    )
}

export default Mode