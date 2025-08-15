import pool from "../../db/config.js";
import format from "pg-format";

//Crear una ruta GET /joyas/limit
export const getJoyasLimit = async ({
  order_by = "id_ASC",
  limit = 3,
  page = 1,
}) => {
  const [columna, orden] = order_by.split("_");
  const offset = (page - 1) * limit;
  const formatQuery = format(
    "SELECT * FROM inventario ORDER BY %s %s LIMIT %s OFFSET %s",
    columna,
    orden,
    limit,
    offset
  );

  const resultado = await pool.query(formatQuery);
  return resultado.rows;
};

// Crear una ruta GET /joyas/filtros

export const getJoyasFiltros = async ({
  precio_max,
  precio_min,
  categoria,
  metal,
}) => {
  const filtros = [];
  if (precio_max) {
    filtros.push(`precio <= ${precio_max}`);
  }

  if (precio_min) {
    filtros.push(`precio >= ${precio_min}`);
  }

  if (categoria) {
    filtros.push(`categoria= '${categoria}'`);
  }

  if (metal) {
    filtros.push(`metal= '${metal}'`);
  }

  let consulta = "SELECT * FROM inventario";
  if (filtros.length > 0) {
    consulta += " WHERE " + filtros.join(" AND ");
  }

  const resultado = await pool.query(consulta);
  return resultado.rows;
};
