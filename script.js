function enviaFormulario(){
    let nombre = document.getElementById("nombre").value;
    let correo = document.getElementById("correo").value;
    let telefono = document.getElementById("telefono").value;
    let servicio = document.getElementById("servicio").value;
    let mensaje = document.getElementById("mensaje").value;

    let texto =
    "Hola, quiero agendar una cita.%0A%0A" +
    "Nombre:" + nombre + "%0A" +
    "Correo:" + correo + "%0A" +
    "Telefono:" + telefono + "%0A" +
    "Servicio:" + servicio + "%0A" +
    "Mensaje:" + mensaje;
window.open("https://wa.me/573118581021?text=" + texto, "_blank");
}