import express from "express";

interface Alumno {
  id: number;
  nombre: string;
}

const alumnos: Alumno[] = [
  { id: 1, nombre: "Ana" },
  { id: 2, nombre: "Cristian" },
];

const app = express();

//req es lo que me piden y res es la respuesta
//cuando abro un navegador con /alumnos se muestran mis dos alumnos
app.get("/alumnos", (req, res) => {
  res.json(alumnos);
});

//cuando abro un navegador con la ruta /alumnos/:id se muestra 
app.get("/alumnos/:id", (req, res) => {
    //aqui extraigo el id que me esta llegando desde el req
  const id = Number(req.params.id);
  //consigo el alumno con el id que he extraido
  const alumno = alumnos.find((a) => a.id === id);

  //si el alumno no existe devolvemos un error
  if (alumno === undefined) {
    res.status(404).json({ error: "Alumno no encontrado" });
    return;
  }

  res.json(alumno);
});

//abre el navegador en el puerto 3000
app.listen(3000, () => {
  console.log("Servidor en http://localhost:3000/alumnos/99");
});