import { Injectable } from '@angular/core';
import { IMovie } from '../../pages/movie-filter/movie-filter.model';

@Injectable({
  providedIn: 'root',
})
export class MovieService {
  get movies() {
    return [
      // ==================== MOVIES ====================
      {
        title: 'Avengers: Endgame',
        imagePath: '/movies/avengers-endgame.jpg',
        rating: 8.4,
        cast: ['Robert Downey Jr.', 'Chris Evans', 'Chris Hemsworth'],
        description:
          'The remaining Avengers attempt to undo the devastating events caused by Thanos and restore the universe.',
        character: ['Iron Man', 'Captain America', 'Thor', 'Thanos'],
        releaseDate: new Date('2019-04-26'),
        type: 'Movie',
        genre: 'Drama',
      },
      {
        title: 'Deadpool',
        imagePath: '/movies/deadpool.jpg',
        rating: 8.0,
        cast: ['Ryan Reynolds', 'Morena Baccarin', 'T. J. Miller'],
        description:
          'A wisecracking antihero seeks revenge after an experiment leaves him with accelerated healing abilities.',
        character: ['Wade Wilson', 'Vanessa', 'Ajax', 'Colossus'],
        releaseDate: new Date('2016-02-12'),
        type: 'Movie',
        genre: 'Comedy',
      },
      {
        title: 'Shutter Island',
        imagePath: '/movies/shutter-island.jpg',
        rating: 8.2,
        cast: ['Leonardo DiCaprio', 'Mark Ruffalo', 'Ben Kingsley'],
        description:
          'A U.S. Marshal investigates the disappearance of a patient from an isolated psychiatric facility, uncovering disturbing secrets.',
        character: ['Teddy Daniels', 'Chuck Aule', 'Dr. Cawley', 'Dolores Chanal'],
        releaseDate: new Date('2010-02-19'),
        type: 'Movie',
        genre: 'Drama',
      },
      {
        title: 'Sheep Detective',
        imagePath: '/movies/sheep-detective.jpg',
        rating: 7.5,
        cast: ['Detective Sheep'],
        description:
          'A mysterious detective adventure centered around an unusual sheep solving a strange case.',
        character: ['Sheep Detective'],
        releaseDate: new Date('2020-01-01'),
        type: 'Movie',
        genre: 'Comedy',
      },
      {
        title: 'Iron Man',
        imagePath: '/movies/iron-man.jpg',
        rating: 7.9,
        cast: ['Robert Downey Jr.', 'Gwyneth Paltrow', 'Jeff Bridges'],
        description:
          'After being captured by terrorists, billionaire inventor Tony Stark builds an advanced armored suit and becomes Iron Man.',
        character: ['Tony Stark', 'Pepper Potts', 'Obadiah Stane', 'James Rhodes'],
        releaseDate: new Date('2008-05-02'),
        type: 'Movie',
        genre: 'Sci-Fi',
      },

      // ==================== SERIES ====================
      {
        title: 'The Vampire Diaries',
        imagePath: '/series/vampire-diaries.jpg',
        rating: 7.7,
        cast: ['Nina Dobrev', 'Paul Wesley', 'Ian Somerhalder'],
        description:
          'A young woman becomes caught between two vampire brothers and a supernatural world surrounding their town.',
        character: ['Elena Gilbert', 'Stefan Salvatore', 'Damon Salvatore', 'Caroline Forbes'],
        releaseDate: new Date('2009-09-10'),
        type: 'Series',
        genre: 'Supernatural',
        Episodes: 171,
      },
      {
        title: 'The Originals',
        imagePath: '/series/the-originals.jpg',
        rating: 8.3,
        cast: ['Joseph Morgan', 'Daniel Gillies', 'Phoebe Tonkin'],
        description:
          'The Mikaelson family returns to New Orleans, where they face enemies, supernatural politics and conflicts within their own family.',
        character: ['Klaus Mikaelson', 'Elijah Mikaelson', 'Rebekah Mikaelson', 'Hayley Marshall'],
        releaseDate: new Date('2013-10-03'),
        type: 'Series',
        genre: 'Supernatural',
        Episodes: 92,
      },
      {
        title: 'Supernatural',
        imagePath: '/series/supernatural.jpg',
        rating: 8.4,
        cast: ['Jared Padalecki', 'Jensen Ackles', 'Misha Collins'],
        description:
          'Two brothers travel across America hunting monsters, demons, ghosts and other supernatural threats.',
        character: ['Sam Winchester', 'Dean Winchester', 'Castiel', 'Crowley'],
        releaseDate: new Date('2005-09-13'),
        type: 'Series',
        genre: 'Supernatural',
        Episodes: 327,
      },
      {
        title: 'House M.D.',
        imagePath: '/series/house-md.jpg',
        rating: 8.7,
        cast: ['Hugh Laurie', 'Lisa Edelstein', 'Robert Sean Leonard'],
        description:
          'A brilliant but unconventional doctor leads a team that solves complex medical mysteries.',
        character: ['Gregory House', 'James Wilson', 'Lisa Cuddy', 'Eric Foreman'],
        releaseDate: new Date('2004-11-16'),
        type: 'Series',
        genre: 'Drama',
        Episodes: 177,
      },
      {
        title: 'The Boys',
        imagePath: '/series/the-boys.jpg',
        rating: 8.6,
        cast: ['Karl Urban', 'Jack Quaid', 'Antony Starr'],
        description:
          'A group of vigilantes takes on corrupt superheroes who abuse their powers and influence.',
        character: ['Billy Butcher', 'Hughie Campbell', 'Homelander', 'Starlight'],
        releaseDate: new Date('2019-07-26'),
        type: 'Series',
        genre: 'Drama',
        Episodes: 48,
      },

      // ==================== ANIME ====================
      {
        title: 'Demon Slayer',
        imagePath: '/anime/demon-slayer.jpg',
        rating: 8.6,
        cast: ['Natsuki Hanae', 'Hiro Shimono', 'Akari Kito'],
        description:
          'Tanjiro joins the Demon Slayer Corps after his family is slaughtered and his sister is transformed into a demon.',
        character: ['Tanjiro Kamado', 'Nezuko Kamado', 'Zenitsu Agatsuma', 'Inosuke Hashibira'],
        releaseDate: new Date('2019-04-06'),
        type: 'Anime',
        genre: 'Supernatural',
        Episodes: 63,
      },
      {
        title: 'Jujutsu Kaisen',
        imagePath: '/anime/jujutsu-kaisen.jpg',
        rating: 8.5,
        cast: ['Junya Enoki', 'Yuma Uchida', 'Yuichi Nakamura'],
        description:
          'Yuji Itadori enters the dangerous world of jujutsu sorcery after becoming host to a powerful curse.',
        character: ['Yuji Itadori', 'Satoru Gojo', 'Megumi Fushiguro', 'Nobara Kugisaki'],
        releaseDate: new Date('2020-10-03'),
        type: 'Anime',
        genre: 'Supernatural',
        Episodes: 47,
      },
      {
        title: 'Black Clover',
        imagePath: '/anime/black-clover.jpg',
        rating: 8.2,
        cast: ['Gakuto Kajiwara', 'Nobunaga Shimazaki', 'Kana Yuuki'],
        description:
          'Asta, a boy born without magic, aims to become the strongest mage in the Clover Kingdom.',
        character: ['Asta', 'Yuno', 'Noelle Silva', 'Yami Sukehiro'],
        releaseDate: new Date('2017-10-03'),
        type: 'Anime',
        genre: 'Drama',
        Episodes: 170,
      },
      {
        title: 'Solo Leveling',
        imagePath: '/anime/solo-leveling.jpg',
        rating: 8.8,
        cast: ['Taito Ban', 'Reina Ueda', 'Hiroki Touchi'],
        description:
          'Sung Jin-Woo, once considered the weakest hunter, gains a mysterious system that allows him to level up beyond human limits.',
        character: ['Sung Jin-Woo', 'Cha Hae-In', 'Igris', 'Beru'],
        releaseDate: new Date('2024-01-07'),
        type: 'Anime',
        genre: 'Supernatural',
        Episodes: 25,
      },
      {
        title: 'Bleach',
        imagePath: '/anime/bleach.jpg',
        rating: 8.2,
        cast: ['Masakazu Morita', 'Fumiko Orikasa', 'Noriaki Sugiyama'],
        description:
          'Ichigo Kurosaki gains the powers of a Soul Reaper and is drawn into battles against supernatural enemies.',
        character: ['Ichigo Kurosaki', 'Rukia Kuchiki', 'Byakuya Kuchiki', 'Kenpachi Zaraki'],
        releaseDate: new Date('2004-10-05'),
        type: 'Anime',
        genre: 'Supernatural',
        Episodes: 366,
      },
    ];
  }
}
