import { getCharactersbyId, getCharacters } from "../pages/apiServices"
import { useState, useEffect } from "react"
import { useParams, Link } from "react-router-dom"
import { Swiper, SwiperSlide } from 'swiper/react';
import { Scrollbar } from 'swiper/modules';
import useGlobalReducer from "../hooks/useGlobalReducer";
import 'swiper/css';
import 'swiper/css/scrollbar';

export const CharacterDetail = () => {
    const { id } = useParams();
    const [character, setCharacter] = useState(null);
    const [allCharacters, setAllCharacters] = useState([]);
    const { dispatch, store } = useGlobalReducer();

    useEffect(() => {
        getCharactersbyId(id).then(data => setCharacter(data));
        getCharacters().then(data => setAllCharacters(data.results));
    }, [id]);

    if (!character) return <p>Loading...</p>;

    const isCurrentFavorite = store.favorites.some(f => f.id === character.id && f.type === "character");

    return (
        <div className="container my-5">
            <div className="card p-4">
                <div className="d-flex flex-column flex-md-row gap-4">
                    <img
                        src={`https://cdn.thesimpsonsapi.com/200/character/${character.id}.webp`}
                        style={{ width: "350px", height: "400px", objectFit: "cover" }}
                    />
                    <div>
                        <h1>{character.name}</h1>
                        <p>Age: {character.age || "Unknown"}</p>
                        <p>Gender: {character.gender}</p>
                        <p>Occupation: {character.occupation}</p>
                        <p>Status: {character.status}</p>
                        <h5>Phrases:</h5>
                        <ul>
                            {character.phrases.length > 0
                                ? character.phrases.map((phrase, index) => (
                                    <li key={index}>{phrase}</li>
                                ))
                                : <p>This character has no special phrases</p>
                            }
                        </ul>
                    </div>
                </div>
                <div className="d-flex gap-2 mt-3">
                    <Link to="/" className="btn btn-warning">Go back to home</Link>
                    <button
                        className="btn btn-warning btn-sm"
                        onClick={() => dispatch({
                            type: isCurrentFavorite ? "delete_favorite" : "add_favorite",
                            payload: { ...character, type: "character" }
                        })}
                    >
                        <i className="fa-solid fa-heart" style={{ color: isCurrentFavorite ? "red" : "rgb(0,0,0)" }}></i>
                    </button>
                </div>
            </div>

            <h2 className="mt-5 mb-3">Other Characters</h2>
            <Swiper
                modules={[Scrollbar]}
                scrollbar={{ draggable: true }}
                grabCursor={true}
                spaceBetween={15}
               breakpoints={{
        768: { slidesPerView: 3 },
        1024: { slidesPerView: 4 },
    }}
                style={{ paddingBottom: "30px" }}
            >
                {allCharacters.map(c => {
                    const isFavorite = store.favorites.some(f => f.id === c.id && f.type === "character");
                    return (
                        <SwiperSlide style={{ height: "auto" }} key={c.id}>
                            <div className="card h-100">
                                <img
                                    src={`https://cdn.thesimpsonsapi.com/500/character/${c.id}.webp`}
                                    className="card-img-top"
                                    style={{ objectFit: "cover" }}
                                />
                                <div className="d-flex flex-column card-body">
                                    <h5 className="card-title">{c.name}</h5>
                                    <p>Age: {c.age || "Unknown"}</p>
                                    <div className="d-flex gap-2 mt-auto">
                                        <Link to={`/character/${c.id}`} className="btn btn-warning btn-sm flex-grow-1">View more</Link>
                                        <button
                                            className="btn btn-warning btn-sm"
                                            onClick={() => dispatch({
                                                type: isFavorite ? "delete_favorite" : "add_favorite",
                                                payload: { ...c, type: "character" }
                                            })}
                                        >
                                            <i className="fa-solid fa-heart" style={{ color: isFavorite ? "red" : "rgb(0,0,0)" }}></i>
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </SwiperSlide>
                    );
                })}
            </Swiper>
        </div>
    );
}