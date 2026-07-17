import { useNavigate } from "react-router-dom";
import "./TablaVideojuegos.css";

function Progreso({ valor }) {
    return (
        <div className="progreso-container">
            <div className="barra-fondo">
                <div
                    className="barra-progreso"
                    style={{ width: `${valor}%` }}
                ></div>
            </div>

            <small>{valor.toFixed(0)}%</small>
        </div>
    );
}

function TablaVideojuegos({ videoJuegos, onEliminar }) {

    const navigate = useNavigate();

    function manejarEditar(juego) {
        navigate('/editar/', { state: { juego: juego } });
    }

    return (
        <div className="contenedor">

            <div className="encabezado">
                <h2>Mundo Videojuegos 🎮🏎️⚽</h2>
                <p>{videoJuegos.length} videojuegos</p>
            </div>

            <div className="tabla-responsive">
                <table className="tabla-videojuegos">

                    <thead>
                        <tr>
                            <th>Título</th>
                            <th>Género</th>
                            <th>Plataforma</th>
                            <th>Lanzamiento</th>
                            <th>Precio</th>
                            <th>Disponible</th>
                            <th>Progreso</th>
                            <th>Accion</th>
                        </tr>
                    </thead>

                    <tbody>
                        {videoJuegos.map((juego) => (
                            <tr key={juego.id}>
                                <td>{juego.titulo}</td>
                                <td>{juego.genero}</td>
                                <td>{juego.plataforma}</td>
                                <td>{juego.lanzamiento}</td>
                                <td>${juego.precio.toFixed(2)}</td>
                                <td>
                                    <span
                                        className={
                                            juego.disponible
                                                ? "estado disponible"
                                                : "estado no-disponible"
                                        }
                                    >
                                        {juego.disponible ? "Sí" : "No"}
                                    </span>
                                </td>

                                <td>
                                    <Progreso
                                        valor={juego.progreso * 100}
                                    />
                                </td>

                                <td className="acciones">
                                    <button className="btn-editar"
                                        onClick={() => manejarEditar(juego)}>
                                        Editar
                                    </button>

                                    <button
                                        className="btn-eliminar"
                                        onClick={() => onEliminar(juego.id)}>
                                        Eliminar
                                    </button>
                                </td>

                            </tr>
                        ))}
                    </tbody>

                </table>
            </div>

        </div>
    );
}

export default TablaVideojuegos;