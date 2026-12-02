import "./SellingGraph.css";
import {
    ComposedChart, Bar, Line, XAxis, ResponsiveContainer, Tooltip
} from "recharts";

import GraphSellingIcon from "../../../assets/GraphSellingIcon.svg";
import type { Point } from "../types";

type Props = {
    data: Point[];
};


function SellingGraph({ 
    data 
}: Props) {
    return (
        <div className="container selling-graph">
            <div className="row">
                <img src={GraphSellingIcon} alt="" />
                <div className="type-body title">
                    Tren Penjualanan Harian
                </div>
            </div>
            <div className="spacer-half"></div>
            <div className="row">
                <div className="type-body-sm">
                    Rata-Rata :
                </div>
                <div className="type-body-sm semibold">
                    Rp. 192.269
                </div>
            </div>
                        <div className="spacer"></div>
            <div className="container graph">
                <ResponsiveContainer width="100%" height={240}>
                    <ComposedChart data={data}>
                        <defs>
                            <linearGradient id="barLight" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="0%" stopColor="#0F766E" />
                                <stop offset="100%" stopColor="#9cf2e8" />
                            </linearGradient>
                        </defs>
                        <XAxis dataKey="hour" axisLine={false} tickLine={false} />
                        <Tooltip />
                        <Bar
                            dataKey="total"
                            fill="url(#barLight)"
                            radius={[8, 8, 8, 8]}
                            barSize={50}
                        />

                        <Line
                            type="monotone"
                            dataKey="total"
                            stroke="#0f766e"
                            strokeWidth={3}
                            dot={false}
                            tooltipType="none"
                        />
                    </ComposedChart>
                </ResponsiveContainer>
            </div>
        </div>
    )
}

export default SellingGraph