const botaoConverter=document.getElementById('btnConverter')
const resultado = document.getElementById('resultado')

function converterTemperatura(celsus) {
    const fahrenheit = (celsus * 9) / 5 + 32
    return fahrenheit 
}

botaoConverter.addEventListener("click",function(){
    const campoCelsius = document.getElementById("celsius").value
    resultado.className = 'result' 
    if(!campoCelsius && campoCelsius !== 0) {
        resultado.textContent = 'Digite uma temperatura valida antes de converter'
        resultado.classList.add('error')
        return
    }

    const celsius=Number(campoCelsius)
    const fahrenheit= converterTemperatura(celsius)

    resultado.textContent = `${celsius} ºC equivalem a ${fahrenheit.toFixed(1)}º F`
    resultado.classList.add('success')
})