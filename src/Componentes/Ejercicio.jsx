import { useEffect, useState } from "react";

function Ejercicio() {

  const [name, setName] = useState("");
  const [family, setFamily] = useState("");
  const [order, setOrder] = useState("");
  const [genus, setGenus] = useState("");
  const [nutritions, setNutritions] = useState({});

  async function obtenerFruta() {
    const res = await fetch("https://www.fruityvice.com/api/fruit/1", {
        method:"GET"
    });

    const data = await res.json();
    setName(data.name);
    setFamily(data.family);
    setOrder(data.order);
    setGenus(data.genus);
    setNutritions(data.nutritions);
  }

  useEffect(() => {
    obtenerFruta();
  }, []);

  
  return (
    <div>
      <h1>Taller en Clase</h1>
      <p>{name}</p>
      <p>{family}</p>
      <p>{order}</p>
      <p>{genus}</p>
      <p>{JSON.stringify(nutritions)}</p>
    </div>
  );
}

export default Ejercicio;
