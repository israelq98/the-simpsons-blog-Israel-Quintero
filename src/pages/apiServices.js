const BASE_URL = "https://thesimpsonsapi.com/"

export const getCharacters = async ()=> {
    const response = await fetch(`${BASE_URL}/api/characters`)
    const data = await response.json();
    return data

}

export const getCharactersbyId = async (id)=> {
    const response = await fetch(`${BASE_URL}/api/characters/${id}`)
    const data = await response.json();
    return data
}


export const getLocations = async ()=>{
const response = await fetch(`${BASE_URL}/api/locations`)
const data = await response.json();
return data
}

export const getLocationsbyId = async (id)=>{
    const response = await fetch(`${BASE_URL}/api/locations/${id}`)
    const data = await response.json();
    return data
    
}