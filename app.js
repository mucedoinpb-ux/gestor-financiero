// =========================
// LOCAL STORAGE
// =========================

let gastos =
JSON.parse(localStorage.getItem("gastos")) || [];

let ingresos =
JSON.parse(localStorage.getItem("ingresos")) || [];

let categorias =
JSON.parse(localStorage.getItem("categorias")) || [

"Comida",
"Transporte",
"Hogar",
"Salud",
"Entretenimiento",
"Servicios",
"Inversiones",
"Otros"

];

let tarjetas =
JSON.parse(localStorage.getItem("tarjetas")) || [];

let editando = null;

// =========================
// GUARDAR DATOS
// =========================

function guardarDatos(){

localStorage.setItem(
"gastos",
JSON.stringify(gastos)
);

localStorage.setItem(
"ingresos",
JSON.stringify(ingresos)
);

localStorage.setItem(
"categorias",
JSON.stringify(categorias)
);

localStorage.setItem(
"tarjetas",
JSON.stringify(tarjetas)
);

}

// =========================
// FORMATEAR DINERO
// =========================

function dinero(valor){

return new Intl.NumberFormat(
"es-AR",
{
style:"currency",
currency:"ARS",
maximumFractionDigits:0
}
).format(valor);

}

// =========================
// RENDER CATEGORIAS
// =========================

function renderCategorias(){

const categoria =
document.getElementById("categoria");

const filtro =
document.getElementById("filtroCategoria");

const lista =
document.getElementById("listaCategorias");

categoria.innerHTML = "";
filtro.innerHTML =
`<option value="">Todas las categorías</option>`;

lista.innerHTML = "";

categorias.forEach((cat,index)=>{

categoria.innerHTML += `
<option value="${cat}">
${cat}
</option>
`;

filtro.innerHTML += `
<option value="${cat}">
${cat}
</option>
`;

lista.innerHTML += `

<div class="flex justify-between items-center bg-gray-100 rounded-2xl px-4 py-3 fade-in">

<span class="font-medium">
${cat}
</span>

<div class="action-buttons">

<button
class="edit-button"
onclick="editarCategoria(${index})">

<i class="fa-solid fa-pen"></i>

</button>

<button
class="delete-button"
onclick="eliminarCategoria(${index})">

<i class="fa-solid fa-trash"></i>

</button>

</div>

</div>

`;

});

}

// =========================
// AGREGAR CATEGORIA
// =========================

document
.getElementById("btnAgregarCategoria")
.addEventListener("click",()=>{

const input =
document.getElementById("nuevaCategoria");

const valor =
input.value.trim();

if(!valor){

alert("Escribe una categoría");

return;

}

if(categorias.includes(valor)){

alert("La categoría ya existe");

return;

}

categorias.push(valor);

guardarDatos();

renderCategorias();

input.value = "";

});

// =========================
// EDITAR CATEGORIA
// =========================

function editarCategoria(index){

const nuevo =
prompt(
"Editar categoría:",
categorias[index]
);

if(!nuevo) return;

categorias[index] = nuevo;

guardarDatos();

renderCategorias();

mostrarGastos();

}

// =========================
// ELIMINAR CATEGORIA
// =========================

function eliminarCategoria(index){

if(!confirm("¿Eliminar categoría?"))
return;

categorias.splice(index,1);

guardarDatos();

renderCategorias();

mostrarGastos();

}

// =========================
// RENDER TARJETAS
// =========================

function renderTarjetas(){

const lista =
document.getElementById("listaTarjetas");

const select =
document.getElementById("tarjeta");

lista.innerHTML = "";

select.innerHTML =
`<option value="">Efectivo / Débito</option>`;

tarjetas.forEach((tarjeta,index)=>{

select.innerHTML += `
<option value="${tarjeta.nombre}">
${tarjeta.nombre}
</option>
`;

lista.innerHTML += `

<div class="flex justify-between items-center bg-gray-100 rounded-2xl px-4 py-3 fade-in">

<div>

<div class="font-semibold">
${tarjeta.nombre}
</div>

<div class="text-sm text-gray-500">
Cierre: ${tarjeta.cierre}
| Vence: ${tarjeta.vencimiento}
</div>

</div>

<div class="action-buttons">

<button
class="edit-button"
onclick="editarTarjeta(${index})">

<i class="fa-solid fa-pen"></i>

</button>

<button
class="delete-button"
onclick="eliminarTarjeta(${index})">

<i class="fa-solid fa-trash"></i>

</button>

</div>

</div>

`;

});

}

// =========================
// AGREGAR TARJETA
// =========================

document
.getElementById("btnAgregarTarjeta")
.addEventListener("click",()=>{

const nombre =
document.getElementById("nombreTarjeta")
.value.trim();

const cierre =
document.getElementById("cierreTarjeta")
.value;

const vencimiento =
document.getElementById("vencimientoTarjeta")
.value;

if(!nombre){

alert("Escribe un nombre");

return;

}

tarjetas.push({

nombre,
cierre,
vencimiento

});

guardarDatos();

renderTarjetas();

document.getElementById("nombreTarjeta").value="";
document.getElementById("cierreTarjeta").value="";
document.getElementById("vencimientoTarjeta").value="";

});

// =========================
// EDITAR TARJETA
// =========================

function editarTarjeta(index){

const nuevo =
prompt(
"Editar nombre:",
tarjetas[index].nombre
);

if(!nuevo) return;

tarjetas[index].nombre = nuevo;

guardarDatos();

renderTarjetas();

}

// =========================
// ELIMINAR TARJETA
// =========================

function eliminarTarjeta(index){

if(!confirm("¿Eliminar tarjeta?"))
return;

tarjetas.splice(index,1);

guardarDatos();

renderTarjetas();

}

// =========================
// GUARDAR INGRESO
// =========================

document
.getElementById("formularioIngreso")
.addEventListener("submit",e=>{

e.preventDefault();

const tipo =
document.getElementById("tipoIngreso")
.value;

const monto =
parseFloat(
document.getElementById("montoIngreso")
.value
);

if(!monto){

alert("Monto inválido");

return;

}

ingresos.push({

tipo,
monto

});

guardarDatos();

actualizarDashboard();

e.target.reset();

});

// =========================
// GUARDAR GASTO
// =========================

document
.getElementById("formularioGasto")
.addEventListener("submit",e=>{

e.preventDefault();

const descripcion =
document.getElementById("descripcion")
.value;

const monto =
parseFloat(
document.getElementById("monto")
.value
);

const moneda =
document.getElementById("moneda")
.value;

const categoria =
document.getElementById("categoria")
.value;

const tarjeta =
document.getElementById("tarjeta")
.value;

const cuotas =
parseInt(
document.getElementById("cuotas")
.value
)||1;

const cotizacion =
parseFloat(
document.getElementById("cotizacion")
.value
)||1;

const fechaCompra =
document.getElementById("fechaCompra")
.value;

if(!descripcion || !monto){

alert("Completa los campos");

return;

}

const gasto = {

descripcion,
monto,
moneda,
categoria,
tarjeta,
cuotas,
cotizacion,
fechaCompra

};

if(editando !== null){

gastos[editando] = gasto;

editando = null;

}else{

gastos.push(gasto);

}

guardarDatos();

mostrarGastos();

actualizarDashboard();

actualizarGrafico();

mostrarProximosPagos();

mostrarAlertas();

mostrarProyeccionFinanciera();

mostrarCalendarioFinanciero();

e.target.reset();

});

// =========================
// MOSTRAR GASTOS
// =========================

function mostrarGastos(){

const lista =
document.getElementById("listaGastos");

lista.innerHTML = "";

const texto =
document.getElementById("buscarTexto")
.value
.toLowerCase();

const categoriaFiltro =
document.getElementById("filtroCategoria")
.value;

const hoy = new Date();

const mesActual =
hoy.getMonth();

const añoActual =
hoy.getFullYear();

let movimientos = [];

// ======================
// GENERAR MOVIMIENTOS
// ======================

gastos.forEach((gasto,index)=>{

const fechaCompra =
new Date(gasto.fechaCompra);

let valorTotal =
gasto.moneda==="USD"
? gasto.monto * gasto.cotizacion
: gasto.monto;

const valorCuota =
valorTotal / gasto.cuotas;

// ======================
// EFECTIVO
// ======================

if(!gasto.tarjeta){

movimientos.push({

fecha:
gasto.fechaCompra,

descripcion:
gasto.descripcion,

categoria:
gasto.categoria,

monto:
valorTotal,

cuota:
"Contado",

index

});

return;

}

// ======================
// TARJETAS
// ======================

const tarjeta =
tarjetas.find(
t=>t.nombre===gasto.tarjeta
);

if(!tarjeta) return;

const cierre =
parseInt(tarjeta.cierre);

const vencimiento =
parseInt(tarjeta.vencimiento);

const diaCompra =
fechaCompra.getDate();

let primerMes =
fechaCompra.getMonth();

let primerAño =
fechaCompra.getFullYear();

if(diaCompra > cierre){

primerMes += 2;

}else{

primerMes += 1;

}

// ======================
// GENERAR CUOTAS
// ======================

for(let i=0;i<gasto.cuotas;i++){

const fechaPago =
new Date(
primerAño,
primerMes+i,
vencimiento
);

if(
fechaPago.getMonth()!==mesActual
||
fechaPago.getFullYear()!==añoActual
){

continue;

}

movimientos.push({

fecha:
fechaPago.toLocaleDateString(),

descripcion:
gasto.descripcion,

categoria:
gasto.categoria,

monto:
valorCuota,

cuota:
`${i+1}/${gasto.cuotas}`,

index

});

}

});

// ======================
// FILTROS
// ======================

movimientos =
movimientos.filter(m=>{

return (

m.descripcion
.toLowerCase()
.includes(texto)

&&

(
!categoriaFiltro
||
m.categoria===categoriaFiltro
)

);

});

// ======================
// VACÍO
// ======================

if(movimientos.length===0){

lista.innerHTML = `

<tr>

<td colspan="4"
class="py-8 text-center text-gray-500">

No hay movimientos este mes

</td>

</tr>

`;

return;

}

// ======================
// MOSTRAR
// ======================

movimientos.forEach(m=>{

lista.innerHTML += `

<tr class="table-row fade-in">

<td class="table-cell">

${m.fecha}

</td>

<td class="table-cell">

<div class="font-semibold">
${m.descripcion}
</div>

<div class="text-sm text-gray-500">
${m.categoria}
</div>

</td>

<td class="table-cell font-semibold">

${dinero(m.monto)}

<div class="text-sm text-gray-500">
${m.cuota}
</div>

</td>

<td class="table-cell">

<div class="action-buttons">

<button
class="edit-button"
onclick="editarGasto(${m.index})">

<i class="fa-solid fa-pen"></i>

</button>

<button
class="delete-button"
onclick="eliminarGasto(${m.index})">

<i class="fa-solid fa-trash"></i>

</button>

</div>

</td>

</tr>

`;

});

}

// =========================
// EDITAR GASTO
// =========================

function editarGasto(index){

const gasto = gastos[index];

document.getElementById("descripcion")
.value = gasto.descripcion;

document.getElementById("monto")
.value = gasto.monto;

document.getElementById("moneda")
.value = gasto.moneda;

document.getElementById("categoria")
.value = gasto.categoria;

document.getElementById("tarjeta")
.value = gasto.tarjeta;

document.getElementById("cuotas")
.value = gasto.cuotas;

document.getElementById("cotizacion")
.value = gasto.cotizacion;

document.getElementById("fechaCompra")
.value = gasto.fechaCompra;

editando = index;

}

// =========================
// ELIMINAR GASTO
// =========================

function eliminarGasto(index){

if(!confirm("¿Eliminar gasto?"))
return;

gastos.splice(index,1);

guardarDatos();

mostrarGastos();

actualizarDashboard();

actualizarGrafico();

mostrarProximosPagos();

mostrarAlertas();

mostrarProyeccionFinanciera();

mostrarCalendarioFinanciero();

}

// =========================
// DASHBOARD
// =========================

function actualizarDashboard(){

const hoy = new Date();

const mesActual =
hoy.getMonth();

const añoActual =
hoy.getFullYear();

let totalGastos = 0;

let cuotasPendientes = 0;

// ======================
// RECORRER GASTOS
// ======================

gastos.forEach(g=>{

const fechaCompra =
new Date(g.fechaCompra);

let valorTotal =
g.moneda==="USD"
? g.monto * g.cotizacion
: g.monto;

const valorCuota =
valorTotal / g.cuotas;

// ======================
// SIN TARJETA
// ======================

if(!g.tarjeta){

if(
fechaCompra.getMonth()===mesActual
&&
fechaCompra.getFullYear()===añoActual
){

totalGastos += valorTotal;

}

return;

}

// ======================
// CON TARJETA
// ======================

const tarjeta =
tarjetas.find(
t=>t.nombre===g.tarjeta
);

if(!tarjeta) return;

const cierre =
parseInt(tarjeta.cierre);

const vencimiento =
parseInt(tarjeta.vencimiento);

const diaCompra =
fechaCompra.getDate();

let primerMes =
fechaCompra.getMonth();

let primerAño =
fechaCompra.getFullYear();

// ======================
// SI PASÓ EL CIERRE
// ======================

if(diaCompra > cierre){

primerMes += 2;

}else{

primerMes += 1;

}

// ======================
// GENERAR CUOTAS
// ======================

for(let i=0;i<g.cuotas;i++){

const fechaPago =
new Date(
primerAño,
primerMes + i,
vencimiento
);

if(
fechaPago.getMonth()===mesActual
&&
fechaPago.getFullYear()===añoActual
){

totalGastos += valorCuota;

}

if(fechaPago > hoy){

cuotasPendientes++;

}

}

});

// ======================
// INGRESOS
// ======================

let totalIngresos =
ingresos.reduce(
(acc,i)=>acc+i.monto,
0
);

// ======================
// MOSTRAR
// ======================

document.getElementById("totalGastos")
.textContent =
dinero(totalGastos);

document.getElementById("totalIngresos")
.textContent =
dinero(totalIngresos);

document.getElementById("balanceTotal")
.textContent =
dinero(
totalIngresos-totalGastos
);

document.getElementById("cuotasPendientes")
.textContent =
cuotasPendientes;

}

// =========================
// FILTROS
// =========================

document
.getElementById("buscarTexto")
.addEventListener(
"input",
mostrarGastos
);

document
.getElementById("filtroCategoria")
.addEventListener(
"change",
mostrarGastos
);

// =========================
// GRAFICO
// =========================

let grafico;

function actualizarGrafico(){

const datos = {};

gastos.forEach(g=>{

let valor =
g.moneda==="USD"
? g.monto*g.cotizacion
: g.monto;

if(!datos[g.categoria]){

datos[g.categoria]=0;

}

datos[g.categoria]+=valor;

});

const ctx =
document.getElementById("graficoCategorias");

if(grafico){

grafico.destroy();

}

grafico = new Chart(ctx,{

type:"bar",

data:{

labels:Object.keys(datos),

datasets:[{

data:Object.values(datos),

borderRadius:14,

backgroundColor:"#c8b6a6",

maxBarThickness:36

}]

},

options:{

responsive:true,

plugins:{

legend:{
display:false
}

},

scales:{

x:{
grid:{
display:false
}
},

y:{
beginAtZero:true,
grid:{
display:false
}
}

}

}

});

}

// =========================
// EXPORTAR JSON
// =========================

document
.getElementById("btnExportarJSON")
.addEventListener("click",()=>{

const datos = {

gastos,
ingresos,
categorias,
tarjetas

};

const blob =
new Blob(
[JSON.stringify(datos,null,2)],
{type:"application/json"}
);

const enlace =
document.createElement("a");

enlace.href =
URL.createObjectURL(blob);

enlace.download =
"backup-finanzas.json";

enlace.click();

});

// =========================
// EXPORTAR CSV
// =========================

document
.getElementById("btnExportarCSV")
.addEventListener("click",()=>{

let csv =
"Descripcion,Monto,Categoria,Fecha\n";

gastos.forEach(g=>{

csv +=
`${g.descripcion},${g.monto},${g.categoria},${g.fechaCompra}\n`;

});

const blob =
new Blob([csv],{
type:"text/csv"
});

const enlace =
document.createElement("a");

enlace.href =
URL.createObjectURL(blob);

enlace.download =
"gastos.csv";

enlace.click();

});

// =========================
// DARK MODE
// =========================

const body = document.body;

const btnDark =
document.getElementById("toggleDark");

if(localStorage.getItem("tema")==="dark"){

body.classList.add("dark");

}

btnDark.addEventListener("click",()=>{

body.classList.toggle("dark");

if(body.classList.contains("dark")){

localStorage.setItem(
"tema",
"dark"
);

}else{

localStorage.setItem(
"tema",
"light"
);

}

});

// =========================
// INICIO
// =========================

// =========================
// PROXIMOS PAGOS
// =========================

function mostrarProximosPagos(){

const contenedor =
document.getElementById("proximosPagos");

contenedor.innerHTML = "";

const hoy = new Date();

let proximos = [];

// ======================
// GENERAR CUOTAS FUTURAS
// ======================

gastos.forEach(g=>{

if(!g.tarjeta) return;

const tarjeta =
tarjetas.find(
t=>t.nombre===g.tarjeta
);

if(!tarjeta) return;

const fechaCompra =
new Date(g.fechaCompra);

const cierre =
parseInt(tarjeta.cierre);

const vencimiento =
parseInt(tarjeta.vencimiento);

let valorTotal =
g.moneda==="USD"
? g.monto * g.cotizacion
: g.monto;

const valorCuota =
valorTotal / g.cuotas;

const diaCompra =
fechaCompra.getDate();

let primerMes =
fechaCompra.getMonth();

let primerAño =
fechaCompra.getFullYear();

if(diaCompra > cierre){

primerMes += 2;

}else{

primerMes += 1;

}

// ======================
// CREAR CUOTAS
// ======================

for(let i=0;i<g.cuotas;i++){

const fechaPago =
new Date(
primerAño,
primerMes+i,
vencimiento
);

if(fechaPago < hoy)
continue;

proximos.push({

fecha:fechaPago,

descripcion:g.descripcion,

monto:valorCuota,

cuota:`${i+1}/${g.cuotas}`,

tarjeta:g.tarjeta

});

}

});

// ======================
// ORDENAR
// ======================

proximos.sort(
(a,b)=>a.fecha-b.fecha
);

// ======================
// LIMITAR
// ======================

proximos =
proximos.slice(0,8);

// ======================
// VACIO
// ======================

if(proximos.length===0){

contenedor.innerHTML = `

<p class="text-gray-500">

No hay próximos pagos

</p>

`;

return;

}

// ======================
// MOSTRAR
// ======================

proximos.forEach(p=>{

contenedor.innerHTML += `

<div class="flex justify-between items-center bg-gray-100 dark:bg-slate-800 rounded-2xl p-4 fade-in">

<div>

<div class="font-semibold">
${p.descripcion}
</div>

<div class="text-sm text-gray-500">
${p.cuota}
• ${p.tarjeta}
</div>

</div>

<div class="text-right">

<div class="font-bold">
${dinero(p.monto)}
</div>

<div class="text-sm text-gray-500">

${p.fecha.toLocaleDateString()}

</div>

</div>

</div>

`;

});

}

// =========================
// ALERTAS FINANCIERAS
// =========================

function mostrarAlertas(){

const contenedor =
document.getElementById("alertasFinancieras");

contenedor.innerHTML = "";

const hoy = new Date();

const mesActual =
hoy.getMonth();

const añoActual =
hoy.getFullYear();

let totalGastos = 0;

// ======================
// CALCULAR GASTOS MES
// ======================

gastos.forEach(g=>{

let valor =
g.moneda==="USD"
? g.monto * g.cotizacion
: g.monto;

const cuota =
valor / g.cuotas;

// ======================
// EFECTIVO
// ======================

if(!g.tarjeta){

const fecha =
new Date(g.fechaCompra);

if(
fecha.getMonth()===mesActual
&&
fecha.getFullYear()===añoActual
){

totalGastos += valor;

}

return;

}

// ======================
// TARJETAS
// ======================

const tarjeta =
tarjetas.find(
t=>t.nombre===g.tarjeta
);

if(!tarjeta) return;

const fechaCompra =
new Date(g.fechaCompra);

const cierre =
parseInt(tarjeta.cierre);

const vencimiento =
parseInt(tarjeta.vencimiento);

let primerMes =
fechaCompra.getMonth();

let primerAño =
fechaCompra.getFullYear();

if(fechaCompra.getDate() > cierre){

primerMes += 2;

}else{

primerMes += 1;

}

for(let i=0;i<g.cuotas;i++){

const fechaPago =
new Date(
primerAño,
primerMes+i,
vencimiento
);

if(
fechaPago.getMonth()===mesActual
&&
fechaPago.getFullYear()===añoActual
){

totalGastos += cuota;

}

}

});

// ======================
// INGRESOS
// ======================

const totalIngresos =
ingresos.reduce(
(acc,i)=>acc+i.monto,
0
);

// ======================
// ALERTAS
// ======================

let alertas = [];

// GASTOS > INGRESOS

if(totalGastos > totalIngresos){

alertas.push({

icono:"⚠️",

texto:
"Tus gastos superan tus ingresos este mes."

});

}

// MUCHAS CUOTAS

const cuotasActivas =
gastos.filter(g=>g.cuotas>1).length;

if(cuotasActivas >= 5){

alertas.push({

icono:"💳",

texto:
`Tienes ${cuotasActivas} compras en cuotas activas.`

});

}

// CATEGORIA PRINCIPAL

const categoriasUso = {};

gastos.forEach(g=>{

if(!categoriasUso[g.categoria]){

categoriasUso[g.categoria]=0;

}

categoriasUso[g.categoria]++;

});

const principal =
Object.keys(categoriasUso)
.sort(
(a,b)=>
categoriasUso[b]-categoriasUso[a]
)[0];

if(principal){

alertas.push({

icono:"📊",

texto:
`Tu categoría más utilizada es "${principal}".`

});

}

// SIN ALERTAS

if(alertas.length===0){

alertas.push({

icono:"✅",

texto:
"Tu situación financiera se ve estable."

});

}

// ======================
// MOSTRAR
// ======================

alertas.forEach(a=>{

contenedor.innerHTML += `

<div class="bg-gray-100 dark:bg-slate-800 rounded-2xl p-4 fade-in flex gap-4 items-start">

<div class="text-2xl">
${a.icono}
</div>

<div class="text-sm leading-relaxed">
${a.texto}
</div>

</div>

`;

});

}

// =========================
// CALENDARIO FINANCIERO
// =========================

function mostrarCalendarioFinanciero(){

const contenedor =
document.getElementById(
"calendarioFinanciero"
);

contenedor.innerHTML = "";

let eventos = [];

const hoy = new Date();

// ======================
// GENERAR EVENTOS
// ======================

gastos.forEach(g=>{

// ======================
// CONTADO
// ======================

if(!g.tarjeta){

const fecha =
new Date(g.fechaCompra);

eventos.push({

fecha,

descripcion:g.descripcion,

detalle:g.categoria,

monto:
g.moneda==="USD"
? g.monto * g.cotizacion
: g.monto

});

return;

}

// ======================
// TARJETAS
// ======================

const tarjeta =
tarjetas.find(
t=>t.nombre===g.tarjeta
);

if(!tarjeta) return;

const fechaCompra =
new Date(g.fechaCompra);

const cierre =
parseInt(tarjeta.cierre);

const vencimiento =
parseInt(tarjeta.vencimiento);

let valor =
g.moneda==="USD"
? g.monto * g.cotizacion
: g.monto;

const cuota =
valor / g.cuotas;

let primerMes =
fechaCompra.getMonth();

let primerAño =
fechaCompra.getFullYear();

if(fechaCompra.getDate() > cierre){

primerMes += 2;

}else{

primerMes += 1;

}

// ======================
// GENERAR CUOTAS
// ======================

for(let i=0;i<g.cuotas;i++){

const fechaPago =
new Date(
primerAño,
primerMes+i,
vencimiento
);

if(fechaPago < hoy)
continue;

eventos.push({

fecha:fechaPago,

descripcion:g.descripcion,

detalle:
`${i+1}/${g.cuotas}
• ${g.tarjeta}`,

monto:cuota

});

}

});

// ======================
// ORDENAR
// ======================

eventos.sort(
(a,b)=>a.fecha-b.fecha
);

// ======================
// LIMITAR
// ======================

eventos =
eventos.slice(0,12);

// ======================
// VACIO
// ======================

if(eventos.length===0){

contenedor.innerHTML = `

<p class="text-gray-500">

No hay eventos financieros

</p>

`;

return;

}

// ======================
// MOSTRAR
// ======================

eventos.forEach(e=>{

contenedor.innerHTML += `

<div class="timeline-item fade-in">

<div class="timeline-date">

${e.fecha.toLocaleDateString()}

</div>

<div class="timeline-content">

<div class="timeline-title">

${e.descripcion}

</div>

<div class="timeline-detail">

${e.detalle}

</div>

</div>

<div class="timeline-amount">

${dinero(e.monto)}

</div>

</div>

`;

});

}

renderCategorias();

// =========================
// PROYECCION FINANCIERA
// =========================

function mostrarProyeccionFinanciera(){

const contenedor =
document.getElementById(
"proyeccionFinanciera"
);

contenedor.innerHTML = "";

const hoy = new Date();

let proyeccion = {};

// ======================
// CREAR 6 MESES
// ======================

for(let i=0;i<6;i++){

const fecha =
new Date(
hoy.getFullYear(),
hoy.getMonth()+i,
1
);

const clave =
`${fecha.getFullYear()}-${fecha.getMonth()}`;

proyeccion[clave] = {

mes:
fecha.toLocaleDateString(
"es-AR",
{
month:"long",
year:"numeric"
}
),

total:0

};

}

// ======================
// RECORRER GASTOS
// ======================

gastos.forEach(g=>{

let valor =
g.moneda==="USD"
? g.monto * g.cotizacion
: g.monto;

const cuota =
valor / g.cuotas;

// ======================
// CONTADO
// ======================

if(!g.tarjeta){

const fecha =
new Date(g.fechaCompra);

const clave =
`${fecha.getFullYear()}-${fecha.getMonth()}`;

if(proyeccion[clave]){

proyeccion[clave].total += valor;

}

return;

}

// ======================
// TARJETAS
// ======================

const tarjeta =
tarjetas.find(
t=>t.nombre===g.tarjeta
);

if(!tarjeta) return;

const fechaCompra =
new Date(g.fechaCompra);

const cierre =
parseInt(tarjeta.cierre);

const vencimiento =
parseInt(tarjeta.vencimiento);

let primerMes =
fechaCompra.getMonth();

let primerAño =
fechaCompra.getFullYear();

if(fechaCompra.getDate() > cierre){

primerMes += 2;

}else{

primerMes += 1;

}

// ======================
// GENERAR CUOTAS
// ======================

for(let i=0;i<g.cuotas;i++){

const fechaPago =
new Date(
primerAño,
primerMes+i,
vencimiento
);

const clave =
`${fechaPago.getFullYear()}-${fechaPago.getMonth()}`;

if(proyeccion[clave]){

proyeccion[clave].total += cuota;

}

}

});

// ======================
// MOSTRAR
// ======================

Object.values(proyeccion)
.forEach(p=>{

contenedor.innerHTML += `

<div class="bg-gray-100 dark:bg-slate-800 rounded-2xl p-4 fade-in flex justify-between items-center">

<div>

<div class="font-semibold capitalize">
${p.mes}
</div>

<div class="text-sm text-gray-500">
Gasto proyectado
</div>

</div>

<div class="font-bold">

${dinero(p.total)}

</div>

</div>

`;

});

}

renderTarjetas();

mostrarGastos();

actualizarDashboard();

actualizarGrafico();

mostrarProximosPagos();

mostrarAlertas();

mostrarProyeccionFinanciera();

mostrarCalendarioFinanciero();