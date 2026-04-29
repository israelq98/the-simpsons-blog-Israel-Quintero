import useGlobalReducer from "../hooks/useGlobalReducer";

export const FavoritesModal = () => {
    const { store, dispatch } = useGlobalReducer();

    return (
        <div className="modal fade" id="favoritesModal" tabIndex="-1">
            <div className="modal-dialog">
                <div className="modal-content">
                    <div className="modal-header">
                        <h5 className="modal-title">My Favorites</h5>
                        <button type="button" className="btn-close" data-bs-dismiss="modal"></button>
                    </div>
                    <div className="modal-body">
                        {store.favorites.length === 0
                            ? <p>No favorites yet</p>
                            : store.favorites.map(favorite => (
                                <div key={`${favorite.type}-${favorite.id}`} className="d-flex align-items-center justify-content-between mb-2">
                                    <div className="d-flex align-items-center gap-2">
                                       <i className="fa-solid fa-bookmark" style={{color: "rgb(0, 0, 0)"}}></i>
                                        <span>{favorite.name}</span>
                                    </div>
                                    <button
                                        className="btn btn-danger btn-sm"
                                        onClick={() => dispatch({ type: "delete_favorite", payload: favorite })}
                                    >
                                        <i className="fa-solid fa-trash"></i>
                                    </button>
                                </div>
                            ))
                        }
                    </div>
                    <div className="modal-footer">
                        <button type="button" className="btn btn-secondary" data-bs-dismiss="modal">Close</button>
                    </div>
                </div>
            </div>
        </div>
    );
}