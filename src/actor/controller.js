import { ObjectId } from 'mongodb';
import client from '../common/db.js';
import { Actor } from './actor.js';

const actorCollection = client.db('cine-db').collection('actores');
const peliculaCollection = client.db('cine-db').collection('peliculas');

async function handleInsertActorRequest(req, res) {
    let data = req.body;
    let actor = { ...Actor };
    delete actor._id;

    await peliculaCollection.findOne({ nombre: data.idPelicula })
        .then(async (pelicula) => {
            if (pelicula === null) {
                return res.status(404).send('La película especificada no existe');
            }

            actor.idPelicula = pelicula._id.toString();
            actor.nombre = data.nombre;
            actor.edad = data.edad;
            actor.estaRetirado = data.estaRetirado;
            actor.premios = data.premios;

            await actorCollection.insertOne(actor)
                .then((result) => {
                    if (result === null) return res.status(400).send('Error al guardar registro');
                    return res.status(201).send(result);
                })
                .catch((e) => {
                    return res.status(500).send({ error: e });
                });
        })
        .catch((e) => {
            return res.status(500).send({ error: e });
        });
}

async function handleGetActoresRequest(req, res) {
    await actorCollection.find({}).toArray()
        .then((data) => {
            return res.status(200).send(data);
        })
        .catch((e) => {
            return res.status(500).send({ error: e });
        });
}

async function handleGetActorByIdRequest(req, res) {
    let id = req.params.id;

    try {
        let oid = ObjectId.createFromHexString(id);

        await actorCollection.findOne({ _id: oid })
            .then((data) => {
                if (data === null) return res.status(404).send(data);
                return res.status(200).send(data);
            })
            .catch((e) => {
                return res.status(500).send({ error: e.code });
            });
    } catch (e) {
        return res.status(400).send('Id mal formado');
    }
}

async function handleGetActoresByPeliculaIdRequest(req, res) {
    let id = req.params.pelicula;

    await actorCollection.find({ idPelicula: id }).toArray()
        .then((data) => {
            return res.status(200).send(data);
        })
        .catch((e) => {
            return res.status(500).send({ error: e.code });
        });
}

export default {
    handleInsertActorRequest,
    handleGetActoresRequest,
    handleGetActorByIdRequest,
    handleGetActoresByPeliculaIdRequest
};