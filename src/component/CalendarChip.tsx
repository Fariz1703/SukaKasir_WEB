import "./CalendarChip.css";
import calendarIcon from "../assets/CalendarIcon.svg"



function CalendarChip() {
    return (
        <div>
            <div className="row container calendar">
                <img src={calendarIcon} alt="" width={18} height={20} />
                <div className="type-body-sm">
                    12 Desember 2026
                </div>
            </div>
        </div>
    )
}

export default CalendarChip