const API_URL = 'http://localhost:3000/gastos';

const form = document.getElementById('formGasto');
const tabla = document.getElementById('tablaGastos');
const totalMes = document.getElementById('totalMes');

// Elementos para mostrar errores
const errorDescripcion = document.getElementById('errorDescripcion');
const errorMonto = document.getElementById('errorMonto');
const errorFecha = document.getElementById('errorFecha');

form.addEventListener('submit', async (e) => {
  e.preventDefault();

  // Limpiar errores previos
  errorDescripcion.textContent = '';
  errorMonto.textContent = '';
  errorFecha.textContent = '';

  const descripcion = document.getElementById('descripcion').value.trim();
  const monto = parseFloat(document.getElementById('monto').value);
  const fecha = document.getElementById('fecha').value;

  let valido = true; // bandera

  // 🔹 Validar descripción
  if (descripcion === '') {
    errorDescripcion.textContent = 'Por favor, escribe una descripción.';
    valido = false;
  } else if (/\d/.test(descripcion)) {
    errorDescripcion.textContent = 'La descripción no debe contener números.';
    valido = false;
  }

  // 🔹 Validar monto
  if (isNaN(monto) || monto <= 0) {
    errorMonto.textContent = 'Ingresa un monto válido (mayor que 0).';
    valido = false;
  }

  // 🔹 Validar fecha
  if (!fecha) {
    errorFecha.textContent = 'Selecciona una fecha.';
    valido = false;
  } else {
    const hoy = new Date().toISOString().split('T')[0];
    if (fecha > hoy) {
      errorFecha.textContent = 'La fecha no puede ser futura.';
      valido = false;
    }
  }

  // 🚫 Si hay errores, no se envía
  if (!valido) return;

  // ✅ Si pasa las validaciones, enviar al servidor
  await fetch(API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ descripcion, monto, fecha })
  });

  form.reset();
  cargarGastos();
});

async function cargarGastos() {
  const res = await fetch(API_URL);
  const gastos = await res.json();
  tabla.innerHTML = '';

  let total = 0;

  gastos.forEach(gasto => {
    total += parseFloat(gasto.monto);
    const fila = `
      <tr>
        <td>${gasto.id}</td>
        <td>${gasto.descripcion}</td>
        <td>$${Number(gasto.monto).toLocaleString('es-CO')}</td>
        <td>${formatearFecha(gasto.fecha)}</td>
        <td><button class="btn btn-danger btn-sm" onclick="eliminarGasto(${gasto.id})">Eliminar</button></td>
      </tr>
    `;
    tabla.innerHTML += fila;
  });

  totalMes.textContent = `$${total.toLocaleString('es-CO')}`;
}

async function eliminarGasto(id) {
  await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
  cargarGastos();
}
function formatearFecha(fechaISO) {
    const fecha = new Date(fechaISO);
    const dia = String(fecha.getDate()).padStart(2, '0');
    const mes = String(fecha.getMonth() + 1).padStart(2, '0');
    const año = fecha.getFullYear();
    return `${dia}/${mes}/${año}`; // Ejemplo: 30/10/2025
  }
  
cargarGastos();
