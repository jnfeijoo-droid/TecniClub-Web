let registros = [];

/* CAMBIO DE SECCIONES */
function mostrarMenu(id) {
    document.querySelectorAll('.seccion').forEach(s => s.classList.remove('activa'));
    document.getElementById(id).classList.add('activa');
}

/* REGISTRO */
document.getElementById('formRegistro').addEventListener('submit', function (e) {
    e.preventDefault();

    const i = this.querySelectorAll('input');

    registros.push({
        nombre: i[0].value,
        edad: i[1].value,
        cedula: i[2].value,
        asistencia: false
    });

    this.reset();
    renderTabla();
});

/* TABLA */
function renderTabla() {
    const tabla = document.getElementById('tablaRegistros');
    tabla.innerHTML = '';

    registros.forEach((r, index) => {
        tabla.innerHTML += `
        <tr>
            <td>${r.nombre}</td>
            <td>${r.edad}</td>
            <td>${r.cedula}</td>
            <td>
                <button onclick="editar(${index})">EDITAR</button>
                <button onclick="eliminar(${index})">✕</button>
            </td>
            <td>
                <button class="asistencia ${r.asistencia ? 'presente' : 'ausente'}"
                    onclick="toggleAsistencia(${index})">
                    ${r.asistencia ? 'PRESENTE' : 'AUSENTE'}
                </button>
            </td>
        </tr>`;
    });
}

/* ASISTENCIA */
function toggleAsistencia(i) {
    registros[i].asistencia = !registros[i].asistencia;
    renderTabla();
}

/* EDITAR */
function editar(i) {
    const nuevo = prompt("Editar nombre:", registros[i].nombre);
    if (nuevo) {
        registros[i].nombre = nuevo;
        renderTabla();
    }
}

/* ELIMINAR */
function eliminar(i) {
    if (confirm("¿Eliminar atleta?")) {
        registros.splice(i, 1);
        renderTabla();
    }
}

/* EXPORTAR PDF */
function exportarPDF() {
    let texto = "NÓMINA OFICIAL TECNICLUB\n\n";
    registros.forEach(r => {
        texto += `${r.nombre} - ${r.edad} años - ${r.cedula} - ${r.asistencia ? 'PRESENTE' : 'AUSENTE'}\n`;
    });

    const blob = new Blob([texto], { type: "application/pdf" });
    const url = URL.createObjectURL(blob);

    const a = document.createElement('a');
    a.href = url;
    a.download = "nomina_tecniclub.pdf";
    a.click();
}

