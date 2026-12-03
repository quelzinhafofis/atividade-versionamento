//PRIMEIRA ENTREGA

let precoUnitario = 50;
let quantidade = 3;

console.log("Preço unitário: R$",
precoUnitario);
console.log("Quntidade comprada:",
quantidade);

// SEGUNDA ENTREGA - CALCULO DO SUBTOTAL
let subtotal = precoUnitario * quantidade;
console.log("Subtotal: R$", subtotal);

//TERCEIRA ENTREGA - REGRA DE DESCONTO
let desconto = 0;
if (subtotal > 100) {
    desconto = subtotal * 0.10;
}
console.log("Desconto: R$", desconto);

//QUARTA ENTREGA - VALOR FINAL
let valorfinal = subtotal - desconto;
console.log("Valor final: R$", valorfinal);

// DESAFIO - FRETE
let frete = 0;
if (valorfinal > 150) {
  frete = 0;
} else {
  frete = 15;
}
let valorTotalComFrete = valorfinal + frete;
console.log("frete: R$", frete);
console.log("valor total a pagar: R$", valorTotalComFrete);
