import { getLocations } from "../pages/apiServices";
import useGlobalReducer from "../hooks/useGlobalReducer";
import { useState, useEffect } from "react";
import { Swiper, SwiperSlide } from 'swiper/react';
import { Scrollbar } from 'swiper/modules';
import { Link } from "react-router-dom";
import 'swiper/css';
import 'swiper/css/scrollbar';

export const LocationsCarrousel = () => {
    const [locations, setLocations] = useState([]);
    const { dispatch, store } = useGlobalReducer();

    useEffect(() => {
        getLocations().then(data => {
            setLocations(data.results);
        });
    }, []);

    return (
        <div>
             <h1 className="mt-5 px-4">Locations</h1>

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
                    {locations.map(location => {
const isFavorite = store.favorites.some(f => f.id === location.id && f.type === "location");
                        return (
                            <SwiperSlide key={location.id} style={{ height: "auto" }}>
                                <div className="card h-100">
                                    <img
                                        src={`https://cdn.thesimpsonsapi.com/500/location/${location.id}.webp`}
                                        className="card-img-top"
                                        alt={location.name}
                                        style={{ height: "180px", objectFit: "cover" }}
                                    />
                                    <div className="card-body d-flex flex-column">
                                        <h5 className="card-title">{location.name}</h5>
                                        <p>Town: {location.town || "Springfield"}</p>
                                        <p>Use: {location.use || "Miscellaneous"}</p>
                                        <div className="d-flex gap-2 mt-auto">
                                            <Link to={`/location/${location.id}`} className="btn btn-warning btn-sm flex-grow-1">View more</Link>
                                            <button
                                                className="btn btn-warning btn-sm"
                                                onClick={() => dispatch({
                                                    type: isFavorite ? "delete_favorite" : "add_favorite",
                                                    payload: { ...location, type: "location" }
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
        </div>
    );
};