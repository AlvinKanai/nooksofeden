import * as React from "react";
import { RxArrowRight } from "react-icons/rx";

const SETMORE_BOOKING_URL = "https://nooksofedenplng.setmore.com/";

type SetmoreButtonProps = React.AnchorHTMLAttributes<HTMLAnchorElement>;

const SetmoreButton = ({ children = "Get Started", className = "", ...props }: SetmoreButtonProps) => {
    return (
        <a
            {...props}
            href={SETMORE_BOOKING_URL}
            target="_blank"
            rel="noopener noreferrer"
            className={className}
        >
            {children}
            <RxArrowRight aria-hidden="true" />
        </a>
    );
};

export default SetmoreButton;
