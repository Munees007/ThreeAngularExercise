import { Pipe, PipeTransform } from '@angular/core';
import { Genre, IMovie, MovieType } from '../pages/movie-filter/movie-filter.model';

@Pipe({
  name: 'movieFilterPipe',
})
export class MovieFilterPipe implements PipeTransform {
  transform(value: IMovie[], type: MovieType | string,search:string, genre: Genre | string): IMovie[] {
    value = value.filter((v)=> v.title.toLowerCase().includes(search))
    if(type != "")
    {
        value = value.filter((v)=> v.type == type)
    }
    if(genre != "")
    {
      value = value.filter((v)=> v.genre == genre)
    }
    return value
  }
}
