
require('dotenv').config();
const axios = require('axios');

const PORT = process.env.PUERTO || process.env.PORT || 8080;
const BASE_URL = process.env.BASE_URL || `http://127.0.0.1:${PORT}`;

const api = axios.create({
    baseURL: BASE_URL,
    validateStatus: () => true
});

const fakeId = '507f1f77bcf86cd799439011';


// ========================================
// PRUEBAS DE RECINTOS
// ========================================

// 1. Insertar un recinto.
async function insertarRecinto() {
    const recinto = {
        nombre: 'Auditorio de Pruebas',
        direccion: 'Calle Mayor 123, Puerta A',
        localidad: 'Zaragoza',
        aforoMaximo: 5000
    };

    const respuesta = await api.post('/recintos', recinto);

    if (respuesta.status == 201 &&
        respuesta.data.ok == true &&
        respuesta.data.resultado._id) {
        console.log("OK - Recinto insertado:", respuesta.data.resultado);
        return respuesta.data.resultado._id;
    } else {
        console.log("ERROR - Insertar recinto");
        return null;
    }
}

// 2. Insertar un recinto con datos inválidos.
async function insertarRecintoInvalido() {
    const recinto = {
        nombre: 'A',
        direccion: 'Corta'
    };

    const respuesta = await api.post('/recintos', recinto);

    if (respuesta.status == 500 &&
        respuesta.data.ok == false &&
        respuesta.data.error == 'Error añadiendo recinto')
        console.log("OK - Inserción de recinto inválido devuelve 500");
    else
        console.log("ERROR - Inserción de recinto inválido");
}

// 3. Obtener todos los recintos.
async function obtenerRecintos() {
    const respuesta = await api.get('/recintos');

    if (respuesta.status == 200 &&
        respuesta.data.ok == true &&
        Array.isArray(respuesta.data.resultado))
        console.log("OK - Listado recintos:\n", respuesta.data.resultado);
    else
        console.log("ERROR - Listado recintos");
}

// 4. Obtener un recinto por su ID.
async function obtenerRecinto(id) {
    const respuesta = await api.get('/recintos/' + id);

    if (respuesta.status == 200 &&
        respuesta.data.ok == true &&
        respuesta.data.resultado._id == id)
        console.log("OK - Recinto obtenido:", respuesta.data.resultado);
    else
        console.log("ERROR - Obtener recinto");
}

// 5. Obtener un recinto inexistente.
async function obtenerRecintoInexistente() {
    const respuesta = await api.get('/recintos/' + fakeId);

    if (respuesta.status == 404 &&
        respuesta.data.ok == false &&
        respuesta.data.error == `Recinto ${fakeId} no encontrado`)
        console.log("OK - Recinto inexistente devuelve 404");
    else
        console.log("ERROR - Recinto inexistente");
}

// 6. Obtener recintos de una localidad.
async function obtenerRecintosLocalidad() {
    const respuesta = await api.get('/recintos/localidad/Zaragoza');

    if (respuesta.status == 200 &&
        respuesta.data.ok == true &&
        Array.isArray(respuesta.data.resultado) &&
        respuesta.data.resultado.length > 0)
        console.log("OK - Recintos de Zaragoza:\n", respuesta.data.resultado);
    else
        console.log("ERROR - Recintos de Zaragoza");
}

// 7. Obtener recintos de una localidad inexistente.
async function obtenerRecintosLocalidadInexistente() {
    const respuesta = await api.get('/recintos/localidad/CiudadFicticiaNoExistente');

    if (respuesta.status == 404 &&
        respuesta.data.ok == false &&
        respuesta.data.error == 'No se han encontrado recintos de la localidad indicada')
        console.log("OK - Localidad sin recintos devuelve 404");
    else
        console.log("ERROR - Localidad sin recintos");
}


// ========================================
// PRUEBAS DE EVENTOS
// ========================================

// 8. Insertar un evento.
async function insertarEvento(idRecinto) {
    const evento = {
        nombre: 'Concierto Inaugural 2027',
        fecha: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
        recinto: idRecinto,
        entradas: [
            { tipo: 'General', precio: 30, disponibles: 100 },
            { tipo: 'VIP', precio: 80, disponibles: 25 }
        ]
    };

    const respuesta = await api.post('/eventos', evento);

    if (respuesta.status == 201 &&
        respuesta.data.ok == true &&
        respuesta.data.resultado._id) {
        console.log("OK - Evento insertado:", respuesta.data.resultado);
        return respuesta.data.resultado._id;
    } else {
        console.log("ERROR - Insertar evento");
        return null;
    }
}

// 9. Insertar un evento con datos inválidos.
async function insertarEventoInvalido() {
    const evento = {
        nombre: 'A',
        fecha: 'no-es-fecha'
    };

    const respuesta = await api.post('/eventos', evento);

    if (respuesta.status == 500 &&
        respuesta.data.ok == false &&
        respuesta.data.error == 'Error añadiendo evento')
        console.log("OK - Inserción de evento inválido devuelve 500");
    else
        console.log("ERROR - Inserción de evento inválido");
}

// 10. Obtener todos los eventos.
async function obtenerEventos() {
    const respuesta = await api.get('/eventos');

    if (respuesta.status == 200 &&
        respuesta.data.ok == true &&
        Array.isArray(respuesta.data.resultado) &&
        respuesta.data.resultado.length > 0 &&
        respuesta.data.resultado.some(e => e.recinto && typeof e.recinto == 'object'))
        console.log("OK - Listado eventos:\n", respuesta.data.resultado);
    else
        console.log("ERROR - Listado eventos");
}

// 11. Obtener un evento por su ID.
async function obtenerEvento(id) {
    const respuesta = await api.get('/eventos/' + id);

    if (respuesta.status == 200 &&
        respuesta.data.ok == true &&
        respuesta.data.resultado._id == id)
        console.log("OK - Evento obtenido:", respuesta.data.resultado);
    else
        console.log("ERROR - Obtener evento");
}

// 12. Obtener un evento inexistente.
async function obtenerEventoInexistente() {
    const respuesta = await api.get('/eventos/' + fakeId);

    if (respuesta.status == 404 &&
        respuesta.data.ok == false &&
        respuesta.data.error == `Evento ${fakeId} no encontrado`)
        console.log("OK - Evento inexistente devuelve 404");
    else
        console.log("ERROR - Evento inexistente");
}

// 13. Obtener eventos futuros de una localidad.
async function obtenerEventosLocalidad() {
    const respuesta = await api.get('/eventos/localidad/Zaragoza');

    if (respuesta.status == 200 &&
        respuesta.data.ok == true &&
        Array.isArray(respuesta.data.resultado) &&
        respuesta.data.resultado.length > 0)
        console.log("OK - Eventos de Zaragoza:\n", respuesta.data.resultado);
    else
        console.log("ERROR - Eventos de Zaragoza");
}

// 14. Obtener eventos de una localidad sin eventos.
async function obtenerEventosLocalidadInexistente() {
    const respuesta = await api.get('/eventos/localidad/LocalidadSinEventos123');

    if (respuesta.status == 404 &&
        respuesta.data.ok == false &&
        respuesta.data.error == 'No se han encontrado eventos')
        console.log("OK - Localidad sin eventos devuelve 404");
    else
        console.log("ERROR - Localidad sin eventos");
}

// 15. Consultar las entradas de un evento.
async function obtenerEntradas(idEvento) {
    const respuesta = await api.get('/eventos/entradas/' + idEvento + '/General');

    if (respuesta.status == 200 &&
        respuesta.data.ok == true &&
        respuesta.data.resultado.precio == 30 &&
        respuesta.data.resultado.disponibles == 100)
        console.log("OK - Entradas General:", respuesta.data.resultado);
    else
        console.log("ERROR - Consultar entradas");
}

// 16. Consultar un tipo de entrada inexistente.
async function obtenerEntradasInexistentes(idEvento) {
    const respuesta = await api.get('/eventos/entradas/' + idEvento + '/TipoFalso');

    if (respuesta.status == 404 &&
        respuesta.data.ok == false &&
        respuesta.data.error == `Error obteniendo datos de entrada para evento ${idEvento}`)
        console.log("OK - Tipo de entrada inexistente devuelve 404");
    else
        console.log("ERROR - Tipo de entrada inexistente");
}

// 17. Comprar 5 entradas de tipo General.
async function comprarEntradas(idEvento) {
    const respuesta = await api.put('/eventos/entradas/' + idEvento + '/General/5');

    if (respuesta.status == 200 &&
        respuesta.data.ok == true &&
        respuesta.data.resultado.entradas.some(
            e => e.tipo == 'General' && e.disponibles == 95
        ))
        console.log("OK - Compra de 5 entradas. Quedan 95 disponibles");
    else
        console.log("ERROR - Comprar entradas");
}

// 18. Intentar comprar más entradas de las disponibles.
async function comprarEntradasInsuficientes(idEvento) {
    const respuesta = await api.put('/eventos/entradas/' + idEvento + '/General/9999');

    if (respuesta.status == 404 &&
        respuesta.data.ok == false &&
        respuesta.data.error == `Error actualizando entradas del evento ${idEvento}`)
        console.log("OK - Entradas insuficientes devuelve 404");
    else
        console.log("ERROR - Compra con entradas insuficientes");
}

// 19. Modificar un evento.
async function modificarEvento(idEvento) {
    const datos = {
        nombre: 'Concierto Inaugural Modificado 2027'
    };

    const respuesta = await api.put('/eventos/' + idEvento, datos);

    if (respuesta.status == 200 &&
        respuesta.data.ok == true &&
        respuesta.data.resultado.nombre == datos.nombre)
        console.log("OK - Evento modificado:", respuesta.data.resultado);
    else
        console.log("ERROR - Modificar evento");
}

// 20. Intentar modificar un evento inexistente.
async function modificarEventoInexistente() {
    const datos = {
        nombre: 'Nombre Inexistente'
    };

    const respuesta = await api.put('/eventos/' + fakeId, datos);

    if (respuesta.status == 404 &&
        respuesta.data.ok == false &&
        respuesta.data.error == `Error actualizando evento ${fakeId}`)
        console.log("OK - Modificar evento inexistente devuelve 404");
    else
        console.log("ERROR - Modificar evento inexistente");
}

// 21. Eliminar un evento.
async function eliminarEvento(idEvento) {
    const respuesta = await api.delete('/eventos/' + idEvento);

    if (respuesta.status == 200 &&
        respuesta.data.ok == true &&
        respuesta.data.resultado._id == idEvento)
        console.log("OK - Evento eliminado:", idEvento);
    else
        console.log("ERROR - Eliminar evento");
}

// 22. Intentar eliminar un evento inexistente.
async function eliminarEventoInexistente() {
    const respuesta = await api.delete('/eventos/' + fakeId);

    if (respuesta.status == 404 &&
        respuesta.data.ok == false &&
        respuesta.data.error == `Error eliminando evento ${fakeId}`)
        console.log("OK - Eliminar evento inexistente devuelve 404");
    else
        console.log("ERROR - Eliminar evento inexistente");
}


// ========================================
// ELIMINACIÓN DE RECINTOS
// ========================================

// 23. Eliminar un recinto.
async function eliminarRecinto(idRecinto) {
    const respuesta = await api.delete('/recintos/' + idRecinto);

    if (respuesta.status == 200 &&
        respuesta.data.ok == true &&
        respuesta.data.resultado._id == idRecinto)
        console.log("OK - Recinto eliminado:", idRecinto);
    else
        console.log("ERROR - Eliminar recinto");
}

// 24. Intentar eliminar un recinto inexistente.
async function eliminarRecintoInexistente() {
    const respuesta = await api.delete('/recintos/' + fakeId);

    if (respuesta.status == 404 &&
        respuesta.data.ok == false &&
        respuesta.data.error == `Error eliminando recinto ${fakeId}`)
        console.log("OK - Eliminar recinto inexistente devuelve 404");
    else
        console.log("ERROR - Eliminar recinto inexistente");
}


// ========================================
// EJECUCIÓN DE TODAS LAS PRUEBAS
// ========================================

async function main() {
    try {
        console.log("\n===== PRUEBAS DE RECINTOS =====");

        const idRecinto = await insertarRecinto();

        await insertarRecintoInvalido();
        await obtenerRecintos();

        if (idRecinto != null)
            await obtenerRecinto(idRecinto);

        await obtenerRecintoInexistente();
        await obtenerRecintosLocalidad();
        await obtenerRecintosLocalidadInexistente();


        console.log("\n===== PRUEBAS DE EVENTOS =====");

        let idEvento = null;

        if (idRecinto != null)
            idEvento = await insertarEvento(idRecinto);

        await insertarEventoInvalido();
        await obtenerEventos();

        if (idEvento != null)
            await obtenerEvento(idEvento);

        await obtenerEventoInexistente();
        await obtenerEventosLocalidad();
        await obtenerEventosLocalidadInexistente();


        console.log("\n===== PRUEBAS DE ENTRADAS =====");

        if (idEvento != null) {
            await obtenerEntradas(idEvento);
            await obtenerEntradasInexistentes(idEvento);
            await comprarEntradas(idEvento);
            await comprarEntradasInsuficientes(idEvento);
        }


        console.log("\n===== MODIFICACIÓN DE EVENTOS =====");

        if (idEvento != null)
            await modificarEvento(idEvento);

        await modificarEventoInexistente();


        console.log("\n===== ELIMINACIÓN DE EVENTOS =====");

        if (idEvento != null)
            await eliminarEvento(idEvento);

        await eliminarEventoInexistente();


        console.log("\n===== ELIMINACIÓN DE RECINTOS =====");

        if (idRecinto != null)
            await eliminarRecinto(idRecinto);

        await eliminarRecintoInexistente();

        console.log("\n===== FIN DE LAS PRUEBAS =====");

    } catch (error) {
        console.log("ERROR - No se han podido completar las pruebas");
        console.log(error.message);
    }
}

main();
