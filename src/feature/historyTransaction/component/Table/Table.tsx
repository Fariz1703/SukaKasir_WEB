import { useNoteContext } from '../../context/HistoryTransactionContext';
import { formatDate, formatTimeString } from '../../../../utils/formatDateTime'
import './Table.css'
import { formatRupiah } from '../../../../utils/FormatRupiah';
import Spinner from '../../../../component/spinner';


function Table() {
    const { notes, noteLoading, fetchNote,setChosenote } = useNoteContext();


    return (
        <div className="container" style={{ flex: 1 }}>
            <table className="table">
                <thead>
                    <tr>
                        <th>
                            No Nota
                        </th>
                        <th>
                            Tanggal
                        </th>
                        <th>
                            Jam
                        </th>
                        <th>
                            Aktivitas/Tipe
                        </th>
                        <th>
                            Total Item
                        </th>
                        <th className="right">
                            Total Harga
                        </th>
                    </tr>
                </thead>
                <tbody className='type-body-sm'>
                    {
                        notes.map((note) => (
                            <tr onClick={()=>{setChosenote(note.id)}}>
                                <td style={{ fontWeight: "var(--font-bold)" }}>
                                    {note.id}
                                </td>
                                <td >
                                    {formatDate(note.date_payment)}
                                </td>
                                <td>
                                    {formatTimeString(note.time_payment)}
                                </td>
                                <td>Penjualanan</td>
                                <td>{note.items.length}</td>
                                <td>
                                    {formatRupiah(note.total_Payment)}
                                </td>
                            </tr>

                        ))
                    }
                </tbody>
            </table>
            {noteLoading && (
                <div style={{ display: "flex", justifyContent: "center", padding: 16 }}>
                    <Spinner />
                </div>
            )}
        </div>
    )
}

export default Table