const form = window.document.querySelector("form");
form.addEventListener('submit', function(e) {
    let quilometros = window.document.querySelector('#quilometros');
    let litros = window.document.querySelector('#litros');
    let consumo;
    const distancia = window.document.querySelector('#distancia');

    e.preventDefault();

    quilometros = parseInt(quilometros.value);
    litros = parseInt(litros.value);
 
    if (isNaN(quilometros) || isNaN(litros)){
        distancia.textContent = "Por favor, digite somente números";
    } else if (quilometros <= 0 || litros <= 0) {
       distancia.textContent = "Por favor, digite um número maior que 0";
    }else{
        
       consumo = (quilometros / litros);
       
alert(consumo);
       if ( consumo < 5){
            window.alert (`Consumo muito alto`);
        } else if (consumo < 8){
            window.alert("Consumo alto");
        } else if (consumo < 12){
            window.alert("Consumo normal");
        } else if (consumo < 15){
            window.alert("Consumo bom");
        } else if (consumo > 15){
            window.alert("Consumo excelente");
        }
    }
}
);