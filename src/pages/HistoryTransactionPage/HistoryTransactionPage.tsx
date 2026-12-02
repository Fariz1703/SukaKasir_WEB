import Header from "../../component/Header"
import Table from "../../feature/historyTransaction/component/Table/Table"
import Receipt from "../../feature/historyTransaction/component/Receipt/receipt"
import { NoteProvider } from "../../feature/historyTransaction/context/HistoryTransactionContext";

function HistoryTranscationPage() {
    return (
        <NoteProvider>
            <div className="background">
                <Header></Header>
                <div className="padding">
                    <div className="row" style={{ alignItems: "flex-start" }}>
                        <Table></Table>
                        <Receipt></Receipt>
                    </div>
                </div>
            </div>
        </NoteProvider>
    )
}

export default HistoryTranscationPage