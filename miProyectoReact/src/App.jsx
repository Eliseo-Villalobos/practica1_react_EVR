import './App.css';
import Tarjeta from './Tarjeta';

function App() {

  // Arreglo de objetos
  const personas = [
    {
      nombre: "Luisa",
      carrera: "Ingeniería en Software",
      edad: 29,
      imagen: "https://randomuser.me/api/portraits/women/44.jpg"
    },
    {
      nombre: "Santiago",
      carrera: "Ingeniería en Sistemas",
      edad: 20,
      imagen: "https://randomuser.me/api/portraits/men/32.jpg"
    },
    {
      nombre: "Ramiro",
      carrera: "Informática",
      edad: 21,
      imagen: "https://randomuser.me/api/portraits/men/65.jpg"
    }
  ];

  return (
    <div className="contenedor">

      {
        // Ciclo con map
        personas.map((persona, index) => (
          <Tarjeta
            key={index}
            nombre={persona.nombre}
            carrera={persona.carrera}
            edad={persona.edad}
            imagen={persona.imagen}
          />
        ))
      }

    </div>
  );
}

export default App;