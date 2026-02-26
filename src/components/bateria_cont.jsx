import { useState, useEffect } from "react";

function BateriaCont() {
  const [nombreSonido, setNombreSonido] = useState("");
  const [power, setPower] = useState(false);
  const [volumen, setVolumen] = useState(50);
  const [activePad, setActivePad] = useState(null);
  const pads = [
    { key: "Q", name: "Heater 1", url: "/sounds/Heater-1.mp3" },
    { key: "E", name: "Heater 2", url: "/sounds/Heater-2.mp3" },
    { key: "W", name: "Heater 3", url: "/sounds/Heater-3.mp3" },
    { key: "A", name: "Heater 4", url: "/sounds/Heater-4.mp3" },
    { key: "S", name: "Clap", url: "/sounds/Clap.mp3" },
    { key: "D", name: "Open HH", url: "/sounds/Open_HH.mp3" },
    { key: "Z", name: "Kick 'n Hat", url: "/sounds/Kick_n_Hat.mp3" },
    { key: "X", name: "Kick", url: "/sounds/Kick.mp3" },
    { key: "C", name: "Closed HH", url: "/sounds/Closed_hh.mp3" },
  ];

  const handlePadClick = (pad) => {
    if (!power) return;
    setNombreSonido(pad.name);
    const audio = document.getElementById(pad.key);

    if (audio) {
      audio.currentTime = 0;
      audio.volume = volumen / 100;
      audio.play();
    }
    console.log(pad.key);
  };

  useEffect(() => {
    const teclaPresionada = (e) => {
      if (!power) return; // Si el power está apagado, no hace nada al presionar una tecla

      const tecla = e.key.toUpperCase(); // Convierte la tecla a mayúscula para comparar con las teclas de los pads
      const padEncontrado = pads.find((p) => p.key === tecla); // Busca el pad correspondiente a la tecla presionada
      if (padEncontrado) {
        setActivePad(padEncontrado.key); // Establece el pad activo para aplicar estilos
        handlePadClick(padEncontrado); // Si se encuentra un pad, simula el clic en el pad
      }
    };
    const handleKeyUp = (e) => {
      const tecla = e.key.toUpperCase();
      const padEncontrado = pads.find((pad) => pad.key === tecla);

      if (padEncontrado) {
        setActivePad(null);
      }
    };
    window.addEventListener("keydown", teclaPresionada); // Agrega el event listener para detectar las teclas presionadas
    window.addEventListener("keyup", handleKeyUp); // Agrega el event listener para detectar cuando se suelta una tecla
    return () => {
      window.removeEventListener("keydown", teclaPresionada); // Limpia el event listener cuando el componente se desmonta para evitar fugas de memoria
      window.removeEventListener("keyup", handleKeyUp); // Limpia el event listener para keyup
    };
  }, [power, volumen]);

  return (
    <div id="drum-machine">
      <div className="bg-indigo-900 p-10 rounded-lg shadow-xl w-full  flex flex-col md:flex-row gap-8 ">
        {/* Contenedor principal el div de arriba */}
        {/* 🔹 Columna izquierda - Pads  ⬇️*/}
        <div id="display" className="grid grid-cols-3 gap-4 flex-1">
          {pads.map((pad, index) => (
            <button
              id={pad.name}
              onMouseDown={() => {
                setActivePad(pad.key);
              }}
              onMouseUp={() => setActivePad(null)}
              onClick={() => handlePadClick(pad)}
              className={`
    drum-pad p-6 rounded-lg shadow-md text-white transition-all focus:outline-none
    ${
      activePad === pad.key
        ? "bg-indigo-600  outline-2 outline-blue-500 scale-95"
        : "bg-gray-600 hover:bg-indigo-600 hover:outline-2 hover:outline-blue-500"
    }
  `}
            >
              {pad.key}
              <audio className="clip" id={pad.key} src={pad.url} />
            </button>
          ))}
        </div>
        {/* 🔹 Columna derecha - Controles */}
        <div className="flex flex-col justify-between w-56 gap-8">
          {/* Botón Encendido */}
          <div className="flex flex-col items-center gap-2">
            <span className="text-white font-semibold">Power</span>
            <button
              onClick={() => setPower(!power)}
              className={`w-16 h-8 rounded-full transition-all ${
                power ? "bg-green-500" : "bg-red-500"
              }`}
            >
              <div
                className={`h-6 w-6 bg-white rounded-full shadow-md transform transition-all ${
                  power ? "translate-x-8" : ""
                }`}
              />
            </button>
          </div>

          {/* Display Nombre Sonido */}
          <p
            id="display"
            className="bg-gray-700 text-white text-center py-3 rounded-md font-semibold"
          >
            {/* Si el power está encendido muestra el nombre del sonido o en caso de que este vacio muestra "Select a sound", si no muestra "Power Off" */}
            {power ? nombreSonido || "Select a sound" : "Power Off"}
          </p>

          {/* Control Volumen */}
          <div className="flex flex-col gap-2">
            <span className="text-white text-center">Volume: {volumen}%</span>
            <input
              type="range"
              min="0"
              max="100"
              value={volumen}
              onChange={(e) => {
                if (power) {
                  setVolumen(e.target.value);
                }
              }}
              className="w-full"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default BateriaCont;
