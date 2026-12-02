import "./StatusBadge.css"

import type { ReactNode } from "react";

type StatusBadgeProps = {
  children: ReactNode;
  app?: string;
};

function StatusBadge({
    children,
    app="succes"
}:StatusBadgeProps){
    const className = `status-badge ${app} type-body-sm`
    return (
        <div className={className}>
            {children}
        </div>
    )
}

export default StatusBadge