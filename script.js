let gastos = JSON.parse(localStorage.getItem("Gastos")) || []

gastos = gastos.map(gasto => ({
    ...gasto,
    fecha: new Date(gasto.fecha)
}));

const categorias = [
    "Comida",
    "Transporte",
    "Entretenimiento",
    "Servicios",
    "Otros"
]

const gasto = document.querySelector("#gasto");
const monto = document.querySelector("#monto");
const formularioEleccion = document.querySelector("#formularioEleccion");
const agregarGastos = document.querySelector("#agregarGastos");
let totalHoy = document.querySelector("#totalHoy");
let totalMes = document.querySelector("#totalMes");
const totalCategoria = document.querySelector("#totalCategoria");
const listaGastosIndividuales = document.querySelector("#listaGastosIndividuales");
const descripcion = document.querySelector("#descripcion");

const valoresVacios = () => {
    if(gasto.value.trim() === "" || formularioEleccion.value === "" || monto.value.trim() === ""){
        alert("Algunos campos estan vacíos");
        return false;
    }

    return true;
}

const evaluarValores = () => {

    if(isNaN(monto.value)){
        alert("El gasto es una letra");
        return;
    }
    
    if(Number(monto.value) < 0){
        alert("El gasto debe ser mayor a 0")
        return;
    }
    return true;
    
}

const eliminarGasto = (i) => {
    gastos.splice(i, 1);
    localStorage.setItem("Gastos", JSON.stringify(gastos));
    insertarLista();
    calcular();
}

const insertarLista = () => {
    listaGastosIndividuales.innerHTML = "";

    gastos.forEach((gasto, indice)=>{
        listaGastosIndividuales.innerHTML += `
            <ul>
                <li>Gasto #${indice+1}</li>
                <li>${gasto.descripcion}</li>
                <li>${gasto.monto}</li>
                <li>${gasto.categoria}</li>
                <li>${gasto.fecha.toLocaleDateString()}</li>
                <li>
                    <button onclick="eliminarGasto(${indice})">
                        Eliminar
                    </button>
                </li>
            </ul>

        `;
    });
}

const calcular = () => {
    const gastosHoy = gastos.filter(esDeHoy);
    const totalHoyCalculado = gastosHoy.reduce((acumulador, gasto) => acumulador + gasto.monto, 0);
    totalHoy.textContent = `Total hoy: $${totalHoyCalculado}`;
    const gastosMes = gastos.filter(esDeEsteMes);
    const totalMesCalculado = gastosMes.reduce((acumulador, gasto) => acumulador + gasto.monto, 0);
    totalMes.textContent = `Total mes: $${totalMesCalculado}`;
    totalCategoria.innerHTML = "";

    categorias.forEach(categoria => {

        const total = gastos
            .filter(gasto => gasto.categoria === categoria)
            .reduce((acumulador, gasto) => acumulador + gasto.monto, 0);

        totalCategoria.innerHTML += `
            <p>${categoria}: $${total}</p>
        `;
    });

}
const esDeHoy = (gasto) => {
    const hoy = new Date();

    return (
        gasto.fecha.getDate() === hoy.getDate() &&
        gasto.fecha.getMonth() === hoy.getMonth() &&
        gasto.fecha.getFullYear() === hoy.getFullYear()
    );
};

const esDeEsteMes = (gasto) => {
    const hoy = new Date();

    return (
        gasto.fecha.getMonth() === hoy.getMonth() &&
        gasto.fecha.getFullYear() === hoy.getFullYear()
    );
};

agregarGastos.addEventListener("click", () => {
    
    if (!valoresVacios()) return;
    if (!evaluarValores()) return;

    const nuevoGasto = {
        descripcion: gasto.value,
        monto: Number(monto.value),
        categoria: formularioEleccion.value,
        fecha: new Date()
    }

    gasto.value = ""
    gasto.value = ""
    monto.value = ""
    formularioEleccion.value = ""

    gastos.push(nuevoGasto);
    localStorage.setItem("Gastos", JSON.stringify(gastos));
    insertarLista()
    calcular()
    
})

insertarLista();
calcular();