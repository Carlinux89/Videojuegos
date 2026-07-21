import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import "./FormularioVideojuego.css";


function FormularioVideojuego({ onGuardar }) {

    const location = useLocation();
    const navigate = useNavigate();

    const juegoRecuperado = location.state?.juego || null;
    const fechaActual = new Date().toISOString().split("T")[0];

    const [titulo, setTitulo] = useState("");
    const [genero, setGenero] = useState("");
    const [sinopsis, setSinopsis] = useState("");
    const [plataforma, setPlataforma] = useState("");
    const [lanzamiento, setLanzamiento] = useState("");
    const [precio, setPrecio] = useState(0);
    const [disponible, setDisponible] = useState(true);
    const [progreso, setProgreso] = useState(0);
    const [calificacion, setCalificacion] = useState("");

    const [errores, setErrores] = useState({})

    useEffect(() => {
        if (juegoRecuperado) {
            // eslint-disable-next-line react-hooks/set-state-in-effect
            setTitulo(juegoRecuperado.titulo)
            setGenero(juegoRecuperado.genero)
            setSinopsis(juegoRecuperado.sinopsis || "")
            setPlataforma(juegoRecuperado.plataforma)
            setLanzamiento(
                String(juegoRecuperado.lanzamiento).length === 4
                    ? `${juegoRecuperado.lanzamiento}-01-01`
                    : juegoRecuperado.lanzamiento
            )

            setPrecio(juegoRecuperado.precio)
            setDisponible(juegoRecuperado.disponible)
            setProgreso(juegoRecuperado.progreso)
            setCalificacion(juegoRecuperado.calificacion || "")
        } else {
            setTitulo("");
            setGenero("");
            setSinopsis("");
            setPlataforma("");
            setLanzamiento("");
            setPrecio(0);
            setDisponible("");
            setProgreso(0);
            setCalificacion("")
        }
    }, [juegoRecuperado]
    )

    function manejarGuardar() {

        const nota = Number(calificacion);
        const erroresActivos = {}

        //validaciones
        if (titulo.trim().length < 3) {
            erroresActivos.titulo =
                "El título es obligatorio"
        }

        if (genero.trim() === "") {
            erroresActivos.genero = "El género es obligatorio";
        }

        if (sinopsis.trim().length < 10) {
            erroresActivos.sinopsis =
                "La sinopsis debe tener mínimo 10 caracteres"
        }

        if (nota < 1 || nota > 100) {
            erroresActivos.calificacion =
                "La calificación debe estar entre 1 y 100";
        }

        if (plataforma === "") {
            erroresActivos.plataforma =
                "Debe seleccionar una plataforma";
        }

        if (lanzamiento === "") {
            erroresActivos.lanzamiento =
                "Debe ingresar una fecha de lanzamiento";
        }

        if (Number(precio) <= 0) {
            erroresActivos.precio =
                "El precio debe ser mayor a 0";
        }

        if (Number(progreso) < 0 || Number(progreso) > 100) {
            erroresActivos.progreso =
                "El progreso debe estar entre 0 y 100";
        }

        if (Object.keys(erroresActivos).length > 0) {
            setErrores(erroresActivos);
            return;
        }

        const juego = {
            id: juegoRecuperado !== null && juegoRecuperado !== undefined ? juegoRecuperado.id : Date.now(),
            titulo: titulo,
            genero: genero,
            plataforma: plataforma,
            lanzamiento: lanzamiento,
            precio: Number(precio),
            disponible: disponible,
            progreso: Number(progreso) / 100,
            calificacion: Number(calificacion),
            sinopsis: sinopsis,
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
                {errores.titulo && (
                    <span className="error-mensaje">
                        {errores.titulo}
                    </span>
                )}

            </div>

            <div className="campo">
                <label>Genero</label>
                <input
                    type="text"
                    value={genero}
                    onChange={(e) => setGenero(e.target.value)}
                />
                {errores.genero && (
                    <span className="error-mensaje">
                        {errores.genero}
                    </span>
                )}

            </div>

            <div className="campo">
                <label>Sinopsis</label>

                <textarea
                    value={sinopsis}
                    onChange={(e) => setSinopsis(e.target.value)}
                    rows="5"
                    placeholder="Escribe una breve descripción del videojuego..."
                />
                <small>
                    {sinopsis.length}/250 caracteres
                </small>
                {errores.sinopsis && (
                    <span className="error-mensaje">
                        {errores.sinopsis}
                    </span>
                )}

            </div>

            <div className="campo">
                <label>Lanzamiento</label>
                <input
                    type="date"
                    value={lanzamiento}
                    max={fechaActual}
                    onChange={(e) => setLanzamiento(e.target.value)}
                />

                {errores.lanzamiento && (
                    <span className="error-mensaje">
                        {errores.lanzamiento}
                    </span>
                )}

            </div>

            <div className="campo">
                <label>Precio</label>
                <input
                    type="number"
                    value={precio}
                    onChange={(e) => setPrecio(e.target.value)}
                />
                {errores.precio && (
                    <span className="error-mensaje">
                        {errores.precio}
                    </span>
                )}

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
                {errores.progreso && (
                    <span className="error-mensaje">
                        {errores.progreso}
                    </span>
                )}

            </div>

            <div className="campo">
                <label>Calificación de la Crítica</label>

                <input
                    type="number"
                    min="1"
                    max="100"
                    value={calificacion}
                    onChange={(e) => setCalificacion(e.target.value)}
                />
                {errores.calificacion && (
                    <span className="error-mensaje">
                        {errores.calificacion}
                    </span>
                )}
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
                {errores.plataforma && (
                    <span className="error-mensaje">
                        {errores.plataforma}
                    </span>
                )}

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