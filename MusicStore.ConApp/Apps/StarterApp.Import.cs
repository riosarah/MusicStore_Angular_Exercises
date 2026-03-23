using MusicStore.Logic.Contracts;
using MusicStore.Logic.Entities;
using MusicStore.Logic.Entities.App;
using MusicStore.Logic.Entities.Data;
using System;
using System.Collections.Generic;
using System.Diagnostics.Metrics;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace MusicStore.ConApp.Apps
{
    public partial class StarterApp
    {
        partial void CreateImportMenuItems(ref int menuIdx, List<MenuItem> menuItems)
        {
            menuItems.Add(new()
            {
                Key = "----",
                Text = new string('-', 65),
                Action = (self) => { },
                ForegroundColor = ConsoleColor.DarkGreen,
            });

            menuItems.Add(new()
                {
                    Key = $"{++menuIdx}",
                    OptionalKey = "init_db",
                    Text = ToLabelText($"Start Import", "Started import of csv files"),
                    Action = (self) =>
                    {
                        CreateImport();
                    },
                
            });
        }
        private static void CreateImport()
        {
            using var context = CreateContext();

            var genres = ReadGenresFromCsv().Result;
            AddEntities(genres, async (genre) => await context.GenreSet.AddAsync((Genre)genre));

            context.SaveChangesAsync().Wait();
            PrintEntity(context.GenreSet.GetAllAsync().Result);


            var artists = ReadArtistsFromCsv().Result;
            AddEntities(artists, async (artist) => await context.ArtistSet.AddAsync((Artist)artist));

            context.SaveChangesAsync().Wait();
            PrintEntity(context.ArtistSet.GetAllAsync().Result);

            var albums = ReadAlbumsFromCsv(context).Result;
            AddEntities(albums, async (album) => await context.AlbumSet.AddAsync((Album)album));

            context.SaveChangesAsync().Wait();
            PrintEntity(context.AlbumSet.GetAllAsync().Result);

            var tracks = ReadTracksFromCsv(context).Result;
            AddEntities(tracks, async (track) => await context.TrackSet.AddAsync((Track)track));

            context.SaveChangesAsync().Wait();
            PrintEntity(context.TrackSet.GetAllAsync().Result);
        }
        private static void AddEntities(IEnumerable<EntityObject> entities, Func<EntityObject, Task> addFunc)
        {
            var counter = 0;
            foreach (var entity in entities)
            {
                counter++;
                try
                {
                    addFunc(entity).Wait();
                    
                }
                catch (Exception ex)
                {
                    if(counter < 10)
                    Console.WriteLine($"Error adding entity: {entity.ToString()}. Exception: {ex.Message} {ex.InnerException}");
                }
            }
        }
        private static void PrintEntity(IEnumerable<EntityObject> entities)
        {
            var counter = 10;
            foreach (var entity in entities)
            {
                Console.WriteLine(entity.ToString());
                counter--;
                if(counter == 0)
                {
                    Console.WriteLine($"{entities.Count()} {entities.GetType().Name} have been imported");
                    break;
                }
            }
            Console.WriteLine();
            Console.WriteLine($"{entities.GetType().Name} import completed. Press any key to continue...");
            Console.WriteLine();
            Console.ReadKey();
        }

        private static async Task<IEnumerable<Track>> ReadTracksFromCsv(IContext context)
        {
            var albums = (await context.AlbumSet.GetAllAsync()).ToList();
            var genres = (await context.GenreSet.GetAllAsync()).ToList();
            var lines = (await File.ReadAllLinesAsync("data/tracks.csv")).Skip(1);

            var tracks = lines
                .Select(t => t.Split(";"))
                .Select(t =>
                {
                    var albumId = Int64.Parse(t[2]);
                    var genreId = Int64.Parse(t[3]);
                    var album = albums.FirstOrDefault(e => e.Id == albumId);
                    var genre = genres.FirstOrDefault(e => e.Id == genreId);

                    return new Track()
                    {
                        Title = t[1],
                        AlbumId = album?.Id ?? 0,
                        GenreId = genre?.Id ?? 0,
                        ArtistId = album?.ArtistId ?? 0,
                        Composer = t[4],
                        Milliseconds = int.Parse(t[5]),
                        Bytes = int.Parse(t[6]),
                        UnitPrice = decimal.Parse(t[7])
                    };
                });
            return tracks;
        }

        private static async Task<IEnumerable<Album>> ReadAlbumsFromCsv(IContext context)
        {
            var artists = (await context.ArtistSet.GetAllAsync()).ToList();
            var lines = (await File.ReadAllLinesAsync("data/albums.csv")).Skip(1);

            var albums = lines
                .Select(a => a.Split(";"))
                .Select(a =>
                {
                    var artistId = Int64.Parse(a[2]);
                    var artist = artists.FirstOrDefault(e => e.Id == artistId);
                    return new Album()
                    {
                        Title = a[1],
                        ArtistId = artist?.Id ?? 0
                    };
                });
            return albums;
        }

        private static async Task<IEnumerable<Artist>> ReadArtistsFromCsv()
        {
            var artists = (await File.ReadAllLinesAsync("data/artists.csv")).Skip(1)
                .Select(a => a.Split(";"))
                .Select(a => new Artist()
                {
                    Name = a[1]
                });
            return artists;
        }

        private static async Task<IEnumerable<Genre>> ReadGenresFromCsv()
        {
            var genres = (await File.ReadAllLinesAsync("data/genres.csv")).Skip(1)
                .Select(g => g.Split(";"))
                .Select(g => new Genre()
                {
                    Name = g[1]
                });
            return genres;
        }

       
    }
}
