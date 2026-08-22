export type MovieType = "Movie" | "Series" | "Anime"
export type Genre = "Horror" | "Sci-Fi" | "Comedy" | "Supernatural" | "Drama"
export interface IMovie
{
    title:string,
    imagePath:string,
    rating:number,
    cast?:string[],
    description:string,
    character:string[],
    releaseDate:Date,
    type:MovieType,
    genre:Genre,
    Episodes?:number
}
