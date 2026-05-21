function validarFormulario() {

    let nombre = document.getElementById("nombre").value;
    let direccion = document.getElementById("direccion").value;
    let telefono = document.getElementById("telefono").value;

    if (nombre === "" || direccion === "" || telefono === "") {

        alert("Por favor complete todos los campos");

    } else {

        alert("Pedido realizado correctamente 🛒");

    }
    function comprarProducto(producto){

    alert("Agregaste al pedido: " + producto);

}

}