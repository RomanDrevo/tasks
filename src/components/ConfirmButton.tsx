// Простой confirm-обёртчик, чтобы не писать window.confirm в каждом месте
import * as React from "react";

export function ConfirmButton({
                                  onConfirm,
                                  confirmText = 'Are you sure?',
                                  children,
                                  ...btnProps
                              }: React.ButtonHTMLAttributes<HTMLButtonElement> & {
    onConfirm: () => void | Promise<void>;
    confirmText?: string;
}) {
    return (
        <button
            {...btnProps}
            onClick={async (e) => {
                // Не даём всплыть, если внутри таблицы
                e.stopPropagation?.();
                if (window.confirm(confirmText)) {
                    await onConfirm();
                }
            }}
        >
            {children}
        </button>
    );
}
