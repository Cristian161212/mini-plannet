interface Alumno {
  id: number;
  nombre: string;
  telefono?: string; // el ? significa opcional
}

const ana: Alumno = { id: 1, nombre: "Ana" };
const cristian: Alumno = { id: 2, nombre: "Cristian" };
console.log(ana);
console.log(cristian);


interface Sesion{
    id: number;
    clase : string;
    fecha: Date;
    plazasMaximas: number;
    alumnos: Alumno[]; //un array de alumnos
}


const primeraSesion : Sesion = {
    id: 1, clase : "Tenis", fecha: new Date("2005/12/16"), plazasMaximas : 3, alumnos: [ana,cristian]
}
console.log(primeraSesion);

const segundaSesion: Sesion = {
  id: 2,
  clase: "Yoga",
  fecha: new Date("2027-03-01T18:00"),
  plazasMaximas: 5,
  alumnos: [],
};
console.log(segundaSesion)

/**
 * Función para reservar una plaza dentro de nuestras sesiones
// 1. Si la sesión está llena, devuelve "No quedan plazas"
// 2. Si el alumno ya está apuntado, devuelve "Ya tiene reserva"
// 3. Si no, añádelo y devuelve "Reserva confirmada"
* @param sesion 
* @param alumno 
*/
function reservarPlaza(sesion: Sesion, alumno: Alumno): string {
    //aqui comprobamos que el alumno no está inscrito ya a esa clase
    //si es verdadero es que ese alumno ya existe entonces no podria
    if (sesion.alumnos.some((al) => al.id === alumno.id)) {
        return "Ya tiene reserva";
    }
    //aqui comprobamos que no estan aun las plazas maximas ocupadas
    if (sesion.plazasMaximas === sesion.alumnos.length) {
        return "No quedan plazas";
    }
    
    
    //si no salta nada insertamos dentro de la sesion el alumno y devolvemos reserva confirmada
    sesion.alumnos.push(alumno);
    return "Reserva confirmada";
    
}
const martina: Alumno = { id: 3, nombre: "Martina" };

const otraAna: Alumno = { id: 4, nombre: "Ana" };

console.log(reservarPlaza(primeraSesion, ana));
console.log(reservarPlaza(primeraSesion, martina));
console.log(reservarPlaza(primeraSesion, otraAna));
console.log(reservarPlaza(primeraSesion, martina));



//todas las sesiones del centro
const sesiones: Sesion[] = [primeraSesion, segundaSesion];

function buscarSesion(id: number): Promise<Sesion | undefined> {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(sesiones.find((s) => s.id === id));
    }, 1000);
  });
}

async function reservarPorId(idSesion: number, alumno: Alumno): Promise<string> {
  // A. Guarda en una variable el resultado de: await buscarSesion(idSesion)
  // B. Si no hay sesión, devuelve "La sesión no existe"
  // C. Devuelve lo que diga reservarPlaza

  //aqui estamos esperando a que me llegue mi numero de la sesion para poder hacer los calculos
  const miSesion = await buscarSesion(idSesion);
  //como tenemos puesto arriba que devuelva undefined si no existe estamos comprobando eso

  if (miSesion === undefined) {
    return "La sesión no existe";
  }

  //esto seria asi tambien pero el mismo async cuando le pongo return me crea la promesa
//   return new Promise((resolve) =>{
//     resolve(reservarPlaza(miSesion, alumno));
//   })

//esto me esta creando ya la promesa tambien
  return reservarPlaza(miSesion, alumno);

}

async function main() {
  console.log(await reservarPorId(1, martina));
  //como la sesion 99 no existe debe dar error
  console.log(await reservarPorId(99, martina));
}

main();