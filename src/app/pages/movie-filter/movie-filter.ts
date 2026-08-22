import { Component } from '@angular/core';
import { MovieService } from '../../core/services/movie.service';
import { Genre, IMovie, MovieType } from './movie-filter.model';
import { NgClass } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MovieFilterPipe } from '../../pipes/movie-filter-pipe-pipe';


@Component({
  selector: 'app-movie-filter',
  imports: [NgClass,FormsModule,MovieFilterPipe],
  templateUrl: './movie-filter.html',
  styleUrl: './movie-filter.css',
})
export class MovieFilter {
  movieData:IMovie[] | null = null
  filterByType:MovieType | string = ""
  filterByGenre:Genre | string = ""
  search:string = ""
  constructor(_movieService: MovieService){
    this.movieData = _movieService.movies as IMovie[]
    console.log(this.movieData)
  }  
  isLongTitle(title: string): boolean {
    return title.length > 15;
  }
}
