import { useEffect } from "react";

function Toast({ message, type = "success", onClose }) {

    useEffect(() => {

        const timer = setTimeout(() => {
            onClose();
        }, 3000);

        return () => clearTimeout(timer);

    }, [onClose]);

    const config = {

        success: {
            icon: "✓",
            title: "Success",
            className: "toast-success"
        },

        error: {
            icon: "✕",
            title: "Error",
            className: "toast-error"
        },

        warning: {
            icon: "⚠",
            title: "Warning",
            className: "toast-warning"
        },

        info: {
            icon: "ℹ",
            title: "Information",
            className: "toast-info"
        }

    };

    const current = config[type] || config.success;

    return (

        <div className={`app-toast ${current.className}`}>

            <div className="toast-icon">
                {current.icon}
            </div>

            <div className="toast-content">

                <div className="toast-title">
                    {current.title}
                </div>

                <div className="toast-message">
                    {message}
                </div>

            </div>

            <button
                className="toast-close"
                onClick={onClose}
            >
                ×
            </button>

        </div>

    );

}

export default Toast;