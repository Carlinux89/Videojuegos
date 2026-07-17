import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import "./FormularioVideojuego.css";


function FormularioVideojuego({ onGuardar }) {

    const location = useLocation();
    const navigate = useNavigate();

    const juegoRecuperado = location.state?.juego || null;

    const [titulo, setTitulo] = useState("");
    const [genero, setGenero] = useState("");
    const [plataforma, setPlataforma] = useState("");
    const [lanzamiento, setLanzamiento] = useState("");
    const [precio, setPrecio] = useState(0);
    const [disponible, setDisponible] = useState(true);
    const [progreso, setProgreso] = useState(0);

    useEffect(() => {
        if (juegoRecuperado) {
            // eslint-disable-next-line react-hooks/set-state-in-effect
            setTitulo(juegoRecuperado.titulo)
            setGenero(juegoRecuperado.genero)
            setPlataforma(juegoRecuperado.plataforma)
            setLanzamiento(juegoRecuperado.lanzamiento)
            setPrecio(juegoRecuperado.precio)
            setDisponible(juegoRecuperado.disponible)
            setProgreso(juegoRecuperado.progreso)
        } else {
            setTitulo("");
            setGenero("");
            setPlataforma("");
            setLanzamiento("");
            setPrecio(0);
            setDisponible("");
            setProgreso(0);
        }
    }, [juegoRecuperado]
    )

    function manejarGuardar() {
        const juego = {
            id: juegoRecuperado !== null && juegoRecuperado !== undefined ? juegoRecuperado.id : Date.now(),
            titulo: titulo,
            genero: genero,
            plataforma: plataforma,
            lanzamiento: lanzamiento,
            precio: Number(precio),
            disponible: disponible,
            progreso: Number(progreso) / 100
        }
        onGuardar(juego)
        navigate('/')
    }

    function manejarCancelar() {
        navigate('/')
    }

    return (
        <div className="formulario-videojuego">
            <h2>Formulario Videojuegos</h2>

            <div className="campo">
                <label>Titulo</label>
                <input
                    type="text"
                    value={titulo}
                    onChange={(e) => setTitulo(e.target.value)}
                />
            </div>

            <div className="campo">
                <label>Genero</label>
                <input
                    type="text"
                    value={genero}
                    onChange={(e) => setGenero(e.target.value)}
                />
            </div>

            <div className="campo">
                <label>Lanzamiento</label>
                <input
                    type="text"
                    value={lanzamiento}
                    onChange={(e) => setLanzamiento(e.target.value)}
                />
            </div>

            <div className="campo">
                <label>Precio</label>
                <input
                    type="number"
                    value={precio}
                    onChange={(e) => setPrecio(e.target.value)}
                />
            </div>

            <div className="campo">
                <label>Progreso</label>
                <input
                    type="number"
                    min="0"
                    max="100"
                    value={progreso}
                    onChange={(e) => setProgreso(e.target.value)}
                />
            </div>

            <div className="campo">
                <label>Plataforma</label>
                <select
                    value={plataforma}
                    onChange={(e) => setPlataforma(e.target.value)}
                >
                    <option value="Nintendo Switch">Nintendo Switch</option>
                    <option value="PlayStation 5">PlayStation 5</option>
                    <option value="PC">PC</option>
                    <option value="Xbox Series X">Xbox Series X</option>
                    <option value="Multiplataforma">Multiplataforma</option>
                    <option value="PlayStation 4">PlayStation 4</option>
                </select>
            </div>

            <div className="campo checkbox-campo">
                <label>
                    <input
                        type="checkbox"
                        checked={disponible}
                        onChange={(e) => setDisponible(e.target.checked)}
                    />
                    Juego Disponible
                </label>
            </div>

            <div className="acciones">
                <button onClick={manejarGuardar}>
                    Guardar
                </button>

                <button
                    className="btn-secundario"
                    onClick={manejarCancelar}
                >
                    Cancelar
                </button>
            </div>
        </div>
    )
}

export default FormularioVideojuego;