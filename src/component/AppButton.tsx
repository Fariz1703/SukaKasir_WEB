import "./AppButton.css"
import type { ReactNode, MouseEventHandler } from "react";

type AppButtonProps = {
    children: ReactNode;
    onClick?: MouseEventHandler<HTMLButtonElement>;
    app?: string;
    type?: string;
};


function AppButton({ children, onClick = () => { }, app = "primary", type = "type-button-lg" }: AppButtonProps) {
    const classname = `appButton appButton--${app} ${type}`;

    return (
        <button className={classname} type="button" onClick={onClick}>
            {children}
        </button>
    )
}
export default AppButton