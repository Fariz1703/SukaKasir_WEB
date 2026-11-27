import "./StatusBadge.css"

function StatusBadge({children,app="succes"}){
    const className = `status-badge ${app} type-body-sm`
    return (
        <div className={className}>
            {children}
        </div>
    )
}

export default StatusBadge