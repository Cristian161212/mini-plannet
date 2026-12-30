

//Las promesas lo que hacen es que deja esperando la función hasta que le llegue el dato
//un caso real es cuando tu pides comida te dan el ticket y no la comida, ese ticket es como si fuera la promesa, detras del new promise se
//escribe la funcion que te va a resolver en este caso se llama resolve y le he puesto un timeout para hacer ficticio lo de la base de datos de 2 segundos
function pedirHamburguesa(): Promise<string> {
  return new Promise((resolve) => {
    setTimeout(() => resolve("Hamburguesa lista"), 2000);
  });
}

async function comer() {
  console.log("1. Hago el pedido");
  const comida = await pedirHamburguesa();
  console.log("2.", comida);
}

comer();
console.log("3. Miro el móvil");