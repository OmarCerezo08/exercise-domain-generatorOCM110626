let pronoun = ['the', 'our'];
let adj = ['great', 'big'];
let noun = ['jogger', 'racoon'];

// Recorremos cada pronombre
for (let p = 0; p < pronoun.length; p++) {
  // Recorremos cada adjetivo
  for (let a = 0; a < adj.length; a++) {
    // Recorremos cada sustantivo
    for (let n = 0; n < noun.length; n++) {
      // Combinamos los elementos y los imprimimos en la consola
      console.log(`${pronoun[p]}${adj[a]}${noun[n]}.com`);
    }
  }
}