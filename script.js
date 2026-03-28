const planetas = [ "Terra", "Marte", "Saturno"];
console.log("Planetas: ", planetas);

planetas.push("Júpiter");
console.log("Add 1, gora os planetas são 4: ", planetas);

planetas.shift(1);
console.log("Removido um, agora são: ", planetas);

console.log("Seus planetas finais são: ", planetas);
