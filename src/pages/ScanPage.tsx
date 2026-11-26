import Header from "../component/Header"
import Mode from "../feature/scan/component/Mode"
import SearchItem from "../feature/scan/component/SearchItem";
import ItemWidget from "../feature/scan/component/ItemWidget";
import CheckOutWidget from "../feature/scan/component/CheckOutWidget";
import "./ScanPage.css"
import { useState } from "react";
import type { ModeKey } from "../feature/scan/types";


function ScanPage() {
    const [mode, setMode] = useState<ModeKey>("sales");

    return (
        <div className="background scan-page">
            <Header></Header>
            <div className="padding">
                <Mode
                    value={mode}
                    onChange={setMode}>
                </Mode>
                <div className="row scan-page">
                    <div>
                        <SearchItem></SearchItem>
                        <div className="padding"></div>
                        <div className="product-grid">
                            <ItemWidget></ItemWidget>
                            <ItemWidget></ItemWidget>
                            <ItemWidget></ItemWidget>
                            <ItemWidget></ItemWidget>
                            <ItemWidget></ItemWidget>
                            <ItemWidget></ItemWidget>
                        </div>
                    </div>
                    <CheckOutWidget></CheckOutWidget>
                </div>
            </div>
        </div>
    )
}

export default ScanPage