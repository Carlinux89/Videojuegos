import { useState } from 'react'
import './App.css'
import data from './data/videojuegos'
import TablaVideojuegos from './componentes/TablaVideojuegos'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Navbar from './componentes/Navbar'
import FormularioVideojuego from './componentes/FormularioVideojuego'
import PaginaNoEncontrada from './componentes/PaginaNoEncontrada'


function App() {
  const [videojuegos, setVideojuego] = useState(data)

  function agregarVideojuego(juegoNuevo) {
    setVideojuego([...videojuegos, juegoNuevo])
  }

  function eliminarVideojuego(id) {
    const filtrados = videojuegos.filter((juego) => juego.id !== id)
    setVideojuego(filtrados)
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
    } else {
      agregarVideojuego(miJuego)
    }
  }

  return (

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

    // <div>
    //   <TablaVideojuegos videoJuegos={videojuegos} />
    // </div>
  )
}

export default App
