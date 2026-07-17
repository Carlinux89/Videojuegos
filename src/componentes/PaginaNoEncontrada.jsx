import "./PaginaNoEncontrada.css";
import { Link } from "react-router-dom";

function PaginaNoEncontrada() {
    return (
        <div className="error404">
            <div className="error404-contenido">
                <h1>404</h1>
                <h2>Página no encontrada</h2>

                <p>
                    La página que estás buscando no existe o fue movida.
                </p>

                <Link to="/" className="btn-volver">
                    Volver al inicio
                </Link>
            </div>
        </div>
    );
}

export default PaginaNoEncontrada;