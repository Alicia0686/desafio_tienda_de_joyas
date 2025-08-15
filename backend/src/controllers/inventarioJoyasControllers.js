import pool from "../../db/config.js";
import {
  getJoyasFiltros,
  getJoyasLimit,
} from "../models/inventarioJoyasModel.js";
import HATEOAS from "../helpers/hateoas.js";



//Crear una ruta GET /joyas/limit

export const joyasLimit = async (req, res) => {
  try {
    const { order_by, limit, page } = req.query;
    const resultado = await getJoyasLimit({order_by, limit, page});
    const HateoasData = await HATEOAS("joyas", resultado);
    res.status(200).json({ joyas: HateoasData });
  } catch (error) {
    console.log(error);
    res.status(500).json({ error: "Error al procesar solicitud" });
    console.error("Error=>", error);
  }
};



// Crear una ruta GET /joyas/filtros

export const joyasFiltros = async (req, res) => {
  try {
    const filtro = req.query;
    const joyas = await getJoyasFiltros(filtro);
    res.status(200).json({ joyas });
  } catch (error) {
    console.log(error);
    res.status(500).json({ error: "Error al procesar solicitud" });
    console.error("Error=>", error);
  }
};
