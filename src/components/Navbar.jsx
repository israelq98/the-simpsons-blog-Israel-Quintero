import { Link } from "react-router-dom";
import { FavoritesModal } from "./FavoritesModal";
import useGlobalReducer from "../hooks/useGlobalReducer";

export const Navbar = () => {
    const { store } = useGlobalReducer();
    return (
        <nav className="navbar bg-body-tertiary px-3">
            <div className="container-fluid">
                <a className="navbar-brand" href="#">
                    <img 
                        src="https://thesimpsonsapi.com/logo.webp" 
                        alt="logo" 
                        style={{ width: "150px", height: "auto" }}
                    />
                </a>
                <button className="btn btn-warning" data-bs-toggle="modal" data-bs-target="#favoritesModal">
                    <i className="fa-solid fa-heart"></i> Favorites ({store.favorites.length})
                </button>
            </div>
            <FavoritesModal />
        </nav>
    );
};