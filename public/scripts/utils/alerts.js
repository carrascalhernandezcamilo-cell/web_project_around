import Swal from "sweetalert2";
// ESTILO GENERAL DE LAS ALERTAS
const alertTheme = {
    background: "#1f1f1f",
    color: "#ffffff",
    buttonsStyling: false,
    customClass: {
        popup: "around-alert-popup",
        title: "around-alert-title",
        htmlContainer: "around-alert-text",
        confirmButton: "around-alert-confirm",
        cancelButton: "around-alert-cancel",
    },
};
// ALERTA DE ÉXITO
export function showSuccessAlert(message, title = "¡Eliminado!") {
    Swal.fire(Object.assign(Object.assign({}, alertTheme), { icon: "success", title, text: message, confirmButtonText: "Aceptar" }));
}
// ALERTA DE ERROR
export function showErrorAlert(message) {
    Swal.fire(Object.assign(Object.assign({}, alertTheme), { icon: "error", title: "¡Error!", text: message, confirmButtonText: "Aceptar" }));
}
// ALERTA DE CONFIRMACIÓN
export function showConfirmAlert(message, onConfirm) {
    Swal.fire(Object.assign(Object.assign({}, alertTheme), { title: "¿Estás seguro?", text: message, icon: "warning", showCancelButton: true, confirmButtonText: "Sí, eliminar", cancelButtonText: "Cancelar" })).then((result) => {
        if (result.isConfirmed) {
            onConfirm();
        }
    });
}
