import Header from "../component/Header"
import Baner from "../feature/historyTransaction/component/baner"
import ListItem from "../feature/historyTransaction/component/ListItem"
import TotalWidget from "../feature/historyTransaction/component/TotalWidget"
import Receipt from "../feature/historyTransaction/component/receipt"

function HistoryTransaction() {
    return (
        <div className="background">
            <Header></Header>
            <div className="padding">
                <div className="row" style={{ width: "100%", alignItems: "start" }}>
                    <div style={{ flex: 1 }}>
                        <div>
                            <Baner></Baner>
                            <div className="padding"></div>
                            <ListItem></ListItem>
                            <div className="padding"></div>
                            <TotalWidget></TotalWidget>
                        </div>
                    </div>
                    <div>
                        <Receipt>

                        </Receipt>
                    </div>
                </div>
            </div>
        </div>

    )
}

export default HistoryTransaction