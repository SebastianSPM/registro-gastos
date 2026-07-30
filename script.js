const gastos = []

let gasto = document.querySelector("#gasto");
const monto = document.querySelector("#monto");
const formularioEleccion = document.querySelector("#formularioEleccion");
const agregarGastos = document.querySelector("#agregarGastos");
let totalHoy = document.querySelector("#totalHoy");
let totalMes = document.querySelector("#totalMes");
const totalCategoria = document.querySelector("#totalCategoria");
const listaGastosIndividuales = document.querySelector("#listaGastosIndividuales");
const descripcion = document.querySelector("#descripcion")
let totalMonto = 0;

const valoresVacios = () => {
    if(gasto.value.trim() === "" || formularioEleccion.value === "" || monto.value.trim() === "" || descripcion.value.trim() === ""){
        alert("Algunos campos estan vacíos");
        return;
    }
}

const evaluarValores = () => {

    if(isNaN(gasto.value)){
        alert("El gasto es una letra");
        return;
    }
    
    if(Number(gasto.value) < 0){
        alert("El gasto debe ser mayor a 0")
        return;
    }
    
}

agregarGastos.addEventListener("click", () => {
    
    valoresVacios()
    evaluarValores()

    totalMonto = totalMonto + Number(gasto.value)
    
    totalHoy.textContent = `Gasto: ${totalGasto}`
    totalMes.textContent = `Total monto: ${monto.value}`
    totalCategoria.textContent += `Categoria: ${formularioEleccion.value}`

    const nuevoGasto = {
        descripcion: gasto.value,
        monto: Number(monto.value),
        categoria: formularioEleccion.value,
        fecha: `${new Date().getDate()}/${new Date().getMonth()}/${new Date().getFullYear()}`
    }

    gasto.value = ""
    descripcion.value = ""
    monto.value = ""
    formularioEleccion.value = ""

    gastos.push(nuevoGasto);
    
})

agregarGastosLista.addEventListener("click", () => {
    localStorage.setItem("Gastos", JSON.stringify(gastos))

    listaGastosIndividuales.innerHTML += `
        <br><br>
        <ul>
            <li>Gasto #1</li>
            <li>${gastos[0].descripcion}</li>
            <li>${gastos[0].monto}</li>
            <li>${gastos[0].categoria}</li>
            <li>${gastos[0].fecha}</li>
        </ul>
    `
})