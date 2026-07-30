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
let totalGasto = 0;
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
    
    if(isNaN(monto.value)){
        alert("El monto es una letra")
        return;
    }
    
    if(Number(monto.value) < 0){
        alert("El monto debe ser mayor a 0")
        return;
    }
}

agregarGastos.addEventListener("click", () => {
    
    valoresVacios()
    evaluarValores()

    totalGasto = totalGasto + Number(gasto.value)
    totalHoy.textContent = totalGasto
    

    totalMonto = totalMonto + Number(monto.value)
    totalMes.textContent = totalMonto
    totalCategoria.textContent += ` ${formularioEleccion.value}`

    const nuevoGasto = {
        descripcion: descripcion.value,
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
        ${gastos[0].descripcion}
        ${gastos[0].monto}
        ${gastos[0].categoria}
        ${gastos[0].fecha}
    `
})