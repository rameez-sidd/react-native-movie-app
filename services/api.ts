const url = 'https://api.themoviedb.org/3/keyword/keyword_id/movies';
const options = {
  method: 'GET',
  headers: {
    accept: 'application/json',
    Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiIzMzhjMDViYzk0YjExZGI0NGJmMzgyYjJhOGZkZTZkNiIsIm5iZiI6MTc3MzQ3MzU5Ny41OTgsInN1YiI6IjY5YjUwZjNkYzg4ZjVlOWMwODNiOGEwMSIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.MooPZGXIRFfp1IIbQfyyeWAVmXlAB3A0IYviZn6lb1c'
  }
};

fetch(url, options)
  .then(res => res.json())
  .then(json => console.log(json))
  .catch(err => console.error(err));

export const TMDB_CONFIG = {
    BASE_URL: 'https://api.themoviedb.org/3',
    API_KEY: process.env.EXPO_PUBLIC_MOVIE_API_KEY,
    headers: {
        accept: 'application/json',
        Authorization: `Bearer ${process.env.EXPO_PUBLIC_MOVIE_API_KEY}`
    }
}

export const fetchMovies = async ({ query } : {query: string}) => {
    const endpoint = query ? `${TMDB_CONFIG.BASE_URL}/search/movie?query=${encodeURIComponent(query)}` : `${TMDB_CONFIG.BASE_URL}/discover/movie?sort_by=popularity.desc`;

    console.log(endpoint)

    const response = await fetch(endpoint, {
        method: 'GET',
        headers: TMDB_CONFIG.headers
    })

    if(!response.ok){
        throw new Error(`Failed to fetch movies: ${response.statusText}`)
    }


    const data = await response.json();
    console.log(data);
    
    
    return data.results;
}