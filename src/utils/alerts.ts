
import Swal from "sweetalert2";

// CONFIGURACIÓN GENERAL
const alertTheme = {
    background: "#1f1f1f",
    color: "#ffffff",
    buttonsStyling: false,
    heightAuto: false,

    customClass: {
        popup: "around-alert-popup",
        title: "around-alert-title",
        htmlContainer: "around-alert-text",
        confirmButton: "around-alert-confirm",
        cancelButton: "around-alert-cancel",
    },
};

// ALERTA DE ÉXITO
export function showSuccessAlert(
    message: string,
    title: string = "¡Eliminado!"
): void {
    Swal.fire({
        ...alertTheme,
        icon: "success",
        title,
        text: message,
        timer: 2500,
        timerProgressBar: true,
        showConfirmButton: false,
    });
}

// ALERTA DE ERROR
export function showErrorAlert(message: string): void {
    Swal.fire({
        ...alertTheme,
        icon: "error",
        title: "¡Error!",
        text: message,
        confirmButtonText: "Aceptar",
        showConfirmButton: true,
    });
}

// ALERTA DE CONFIRMACIÓN
export function showConfirmAlert(
    message: string,
    onConfirm: () => void
): void {
    Swal.fire({
        ...alertTheme,
        title: "¿Estás seguro?",
        text: message,
        icon: "warning",
        showCancelButton: true,
        confirmButtonText: "Sí, eliminar",
        cancelButtonText: "Cancelar",
    }).then((result) => {
        if (result.isConfirmed) {
            onConfirm();
        }
    });
}
