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

//permite leer el JSON que me envían
app.use(express.json());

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


//Con el post lo que estamos haciendo es enviar datos para crear algo
app.post("/alumnos", (req, res) => {
    //si no me mandan el nombre, aviso del error y paro
    if (!req.body.nombre) {
        res.status(400).json({ error: "Falta el nombre" });
        return;
    }
    const nuevo: Alumno = {
        id: alumnos.length + 1,
        nombre: req.body.nombre,
    };

    alumnos.push(nuevo);
    //201 significa "creado", y devuelve el alumno para que quien lo envió sepa qué id le ha tocado.
    res.status(201).json(nuevo);
});


//enciende el servidor en el puerto 3000
app.listen(3000, () => {
    console.log("Servidor en http://localhost:3000/alumnos");
});