import { getLocations, getLocationsbyId } from "../pages/apiServices";
import { useState, useEffect } from "react"
import { useParams, Link } from "react-router-dom"
import { Swiper, SwiperSlide } from 'swiper/react';
import { Scrollbar } from 'swiper/modules';
import useGlobalReducer from "../hooks/useGlobalReducer";
import 'swiper/css';
import 'swiper/css/scrollbar';

export const LocationDetail = () => {
    const { id } = useParams();
    const [location, setLocation] = useState(null);
    const [allLocations, setAllLocations] = useState([]);
    const { dispatch, store } = useGlobalReducer();

    useEffect(() => {
        getLocationsbyId(id).then(data => setLocation(data));
        getLocations().then(data => setAllLocations(data.results));
    }, [id]);

    if (!location) return <p>Loading...</p>;

    const isCurrentFavorite = store.favorites.some(f => f.id === location.id && f.type === "location");

    return (
    <div className="container my-5">
        <div className="card p-4">
            <div className="d-flex flex-column flex-md-row gap-4">
                <img
                    src={`https://cdn.thesimpsonsapi.com/500/location/${location.id}.webp`}
                    style={{ width: "100%", maxWidth: "250px", height: "auto", objectFit: "cover" }}
                    className="mx-auto mx-md-0"
                />
                <div>
                    <h1>{location.name}</h1>
                    <p>Town: {location.town || "Springfield"}</p>
                    <p>Use: {location.use || "Miscellaneous"}</p>
                </div>
            </div>
            <div className="d-flex gap-2 mt-3">
                <Link to="/" className="btn btn-warning">Go back to home</Link>
                <button
                    className="btn btn-warning"
                    onClick={() => dispatch({
                        type: isCurrentFavorite ? "delete_favorite" : "add_favorite",
                        payload: { ...location, type: "location" }
                    })}
                >
                    <i className="fa-solid fa-heart" style={{ color: isCurrentFavorite ? "red" : "rgb(0,0,0)" }}></i>
                </button>
            </div>
        </div>

        <h2 className="mt-5 mb-3">Other Locations</h2>
        <Swiper
            modules={[Scrollbar]}
            scrollbar={{ draggable: true }}
            grabCursor={true}
            spaceBetween={15}
            slidesPerView={2}
            style={{ paddingBottom: "30px" }}
            breakpoints={{
                768: { slidesPerView: 3 },
                1024: { slidesPerView: 4 },
            }}
        >
            {allLocations.map(l => {
                const isFavorite = store.favorites.some(f => f.id === l.id && f.type === "location");
                return (
                    <SwiperSlide style={{ height: "auto" }} key={l.id}>
                        <div className="card ">
                            <img
                                src={`https://cdn.thesimpsonsapi.com/500/location/${l.id}.webp`}
                                className="card-img-top"
                                style={{ height: "300px", objectFit: "cover" }}
                            />
                            <div className="d-flex flex-column card-body">
                                <h5 className="card-title">{l.name}</h5>
                                <p>Town: {l.town || "Springfield"}</p>
                                <div className="d-flex gap-1 mt-auto">
                                    <Link to={`/location/${l.id}`} className="btn btn-warning btn-sm flex-grow-1">View more</Link>
                                    <button
                                        className="btn btn-warning btn-sm"
                                        onClick={() => dispatch({
                                            type: isFavorite ? "delete_favorite" : "add_favorite",
                                            payload: { ...l, type: "location" }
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
);}