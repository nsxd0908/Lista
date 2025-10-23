const nombre = document.getElementById("Name")
const edad = document.getElementById("Year")

const Boton = document.getElementById("In")

const Personas = document.getElementById("Der")

const pitusaa = []

function mama(){
    
    Personas.innerHTML = ""
    
    pitusaa.forEach((valor, indice) => {
        
        const di = document.createElement("div")
        di.className = "Ess"
        Personas.appendChild(di)
        
        const spN = document.createElement("span")
        spN.textContent = "Nombre: " + valor.nombre
        di.appendChild(spN)

        const spE = document.createElement("span")
        spE.textContent = "Edad: " + valor.edad
        di.appendChild(spE)
        
        pitusaa.slice(indice, 1)
        
        console.log("send", valor)

    });    
}


Boton.addEventListener("click", () => {
    
    const inNm = nombre.value
    const inEd = edad.value

    if(inNm.trim() !== "" && inEd.trim() !== ""){
        
        pitusaa.push({
            nombre : inNm,
            edad: inEd,
        } )
        

        mama()
        
        console.log(list.Nombre, list.Edad,pitusaa)


    }
})