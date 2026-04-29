import { useContext, useReducer, createContext, useEffect } from "react";
import storeReducer, { initialStore } from "../store"

const StoreContext = createContext() 

export function StoreProvider({ children }) {
    const [store, dispatch] = useReducer(storeReducer, initialStore(), () => {
        const saved = localStorage.getItem("favorites");
        return {
            ...initialStore(),
            favorites: saved ? JSON.parse(saved) : []
        };
    });

    useEffect(() => {
        localStorage.setItem("favorites", JSON.stringify(store.favorites));
    }, [store.favorites]);

    return (
        <StoreContext.Provider value={{ store, dispatch }}>
            {children}
        </StoreContext.Provider>
    );
}

export default function useGlobalReducer() {
    const { dispatch, store } = useContext(StoreContext)
    return { dispatch, store };
}