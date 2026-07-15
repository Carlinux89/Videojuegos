import { useState } from 'react'
import './App.css'
import data from './data/videojuegos'
import TablaVideojuegos from './componentes/TablaVideojuegos'

function App() {
  const [videojuegos] = useState(data)

  return (
    <div>
      <TablaVideojuegos videoJuegos={videojuegos} />
    </div>
  )
}

export default App
