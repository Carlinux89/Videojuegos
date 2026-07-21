import { useEffect, useState } from 'react'
import './App.css'
import data from './data/videojuegos'
import TablaVideojuegos from './componentes/TablaVideojuegos'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Navbar from './componentes/Navbar'
import FormularioVideojuego from './componentes/FormularioVideojuego'
import PaginaNoEncontrada from './componentes/PaginaNoEncontrada'
import AlertaNotificacion from "./componentes/AlertaNotificacion"


function App() {
  const [videojuegos, setVideojuego] = useState(() => {

    const datosGuardados = localStorage.getItem("lista_videojuegos");
    return datosGuardados ? JSON.parse(datosGuardados) : data;
  })

  const [mensaje, setMensaje] = useState("")

  useEffect(() => {
    localStorage.setItem("lista_videojuegos", JSON.stringify(videojuegos));
  }, [videojuegos]);

  function agregarVideojuego(juegoNuevo) {
    setVideojuego([...videojuegos, juegoNuevo])
  }

  function eliminarVideojuego(id) {
    const filtrados = videojuegos.filter((juego) => juego.id !== id)
    setVideojuego(filtrados)
    setMensaje("Videojuego eliminado correctamente ✅");
  }

  function editarVideojuego(juegoEditado) {
    const actualizados = videojuegos.map((juego) => {
      if (juego.id === juegoEditado.id) {
        return juegoEditado
      } else {
        return juego
      }
    })
    setVideojuego(actualizados)
  }

  function manejarGuardar(miJuego) {
    const existe = videojuegos.find((juego) => juego.id === miJuego.id)

    if (existe) {
      editarVideojuego(miJuego)
      setMensaje("Videojuego editado correctamente ✅");
    } else {
      agregarVideojuego(miJuego)
      setMensaje("Videojuego agregado correctamente ✅")
    }
  }

  return (
    <>
      {mensaje && (
        <AlertaNotificacion
          mensaje={mensaje}
        />
      )}


      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route
            path="/"
            element={
              <TablaVideojuegos videoJuegos={videojuegos} onEliminar={eliminarVideojuego} />
            }
          />
          <Route
            path="/nuevo"
            element={
              <FormularioVideojuego
                onGuardar={manejarGuardar}
              />
            }
          />
          <Route
            path="/editar"
            element={
              <FormularioVideojuego
                onGuardar={manejarGuardar}
              />
            }
          />
          <Route
            path="*"
            element={
              <PaginaNoEncontrada />
            }
          />
        </Routes>

      </BrowserRouter>
    </>


  )
}

export default App
