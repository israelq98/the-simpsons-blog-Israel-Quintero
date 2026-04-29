import { getCharacters } from "../pages/apiServices";
import useGlobalReducer from "../hooks/useGlobalReducer";
import { useState, useEffect } from "react";
import { Swiper, SwiperSlide } from 'swiper/react';
import { Scrollbar } from 'swiper/modules';
import { Link } from "react-router-dom";
import 'swiper/css';
import 'swiper/css/scrollbar'

export const Characterscarroulsel = () => {
    const [characters, setCharacters] = useState([]);
    const { dispatch, store } = useGlobalReducer()


    useEffect(() => {
        getCharacters().then(data => {
            setCharacters(data.results);
        });
    }, []);

    return (
        <div>
           <h1 className="mt-5 px-4">Characters</h1>

        <div className="my-4 px-3">
            <Swiper
                modules={[Scrollbar]}
                scrollbar={{ draggable: true }}
                grabCursor={true}
                spaceBetween={15}
                style={{ paddingBottom: "30px" }}
                breakpoints={{
                    320: { slidesPerView: 1 },
                    576: { slidesPerView: 2 },
                    768: { slidesPerView: 3 },
                    1024: { slidesPerView: 4 },
                    1280: { slidesPerView: 5 },
                }}
            >
                    {characters.map(character => {
                        const isFavorite = store.favorites.some(f => f.id === character.id && f.type === "character");
                            console.log(character.name, isFavorite);

                        return (

                            <SwiperSlide style={{ height: "auto" }} key={character.id}>
                                <div className="card  h-100">
                                    <img
                                        src={`https://cdn.thesimpsonsapi.com/500/character/${character.id}.webp`}
                                        className="card-img-top"
                                        alt={character.name}
                                        style={{ objectFit: "cover" }}
                                    />
                                    <div className="d-flex flex-column card-body">
                                        <h5 className="card-title">{character.name}</h5>
                                        <p>Occupation: {character.occupation}</p>
                                        <p>Age: {character.age || "Not mentioned in the show"}</p>
                                        <div className="d-flex gap-2 mt-auto">
                                            <Link to={`/character/${character.id}`} className="btn btn-warning">View more</Link>
                                            <button
                                                className="btn btn-warning"
                                                onClick={() => dispatch({ 
                                                    type: isFavorite ? "delete_favorite" : "add_favorite",
                                                    payload: { ...character, type: "character" }
                                                })}
                                            >
                                                <i className="fa-solid fa-heart" style={{ color: isFavorite ? "red" : "rgb(0,0,0)" }}></i>
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </SwiperSlide>
                        )
                    })}
                </Swiper>

            </div>
            {/* <img className="" src="https://images.seeklogo.com/logo-png/13/2/the-simpsons-logo-png_seeklogo-139134.png"></img> */}

        </div >
    );
};