// función  estructura HATEOAS
const HATEOAS = async (entidad, data) => {
  const resultado = data.map((item) => {
    return {
      ...item,
      href:`http://localhost:3000/joyas/${entidad}/${item.id}`,
       
    };
  }).slice(0, 4);
  const total = data.length;
  const dataHateoas = {
    total,
    resultado,
  };
  return dataHateoas;
};

export default HATEOAS;
