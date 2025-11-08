const   link          = "https://cataas.com/",
        contenedorImg = document.getElementById("contenedor-img"),
        btnSiguiente  = document.getElementById("siguiente"),
        objParam      = { type : "square", fit : "scale-down", position : "center"},
        params        = new URLSearchParams(objParam);


async function traerUnGatito(){
    try{
        let promise = await fetch(link + `cat?${objParam}`);
        let res = await promise.blob();

        dibujarGatito(res);
    } catch(error){
        alert("there was an error" + error)        
    }
}

function dibujarGatito(img){
    let contenedor = document.createElement("img");
    let urlImg = URL.createObjectURL(img);
    contenedorImg.innerHTML = "";
    contenedor.setAttribute("src", urlImg);

    contenedorImg.appendChild(contenedor);
}


btnSiguiente.addEventListener("click", () => {traerUnGatito()});
traerUnGatito();