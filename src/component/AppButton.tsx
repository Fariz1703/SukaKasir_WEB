import "./AppButton.css"
import type { ReactNode, MouseEventHandler } from "react";

type AppButtonProps = {
    children: ReactNode;
    onClick?: MouseEventHandler<HTMLButtonElement>;
    shrink?:boolean;
    app?: string;
    type?: string;
    disable?:boolean
};


function AppButton({
    children,
    onClick = () => { },
    shrink=false,
    app = "primary",
    type = "type-button-lg",
    disable = false
}: AppButtonProps) {
    const classname = `appButton appButton--${app} ${type} ${shrink? "appButton--shrink":""}`;

    return (
        <button className={classname} type="button" onClick={onClick} disabled={disable}>
            {children}
        </button>
    )
}
export default AppButton