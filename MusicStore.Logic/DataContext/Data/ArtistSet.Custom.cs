#if GENERATEDCODE_ON
using Microsoft.EntityFrameworkCore.Query;
using MusicStore.Common.Contracts.App;
using MusicStore.Common.Contracts.Data;
using MusicStore.Logic.DataContext.App;
using MusicStore.Logic.Entities.App;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Linq.Dynamic.Core;
using System.Text;
using System.Threading.Tasks;

namespace MusicStore.Logic.DataContext.Data
{
    internal partial class ArtistSet
    {

        record TrackResult(int AlbumCount, int TrackCount, long TotalTime, double TotalPrice);
        public async Task<Models.Data.ArtistStatistics[]> CalculateStatisticsAsync()
        {
            var result = new List<Models.Data.ArtistStatistics>();
            var artists = await GetAllAsync().ConfigureAwait(false);

            var trackSet = Context.GetEntitySet<Entities.App.Track>().ExecuteAsNoTrackingSet();

            foreach (var artist in artists)
            {
                //var model = new Models.Data.ArtistStatistics
                //{
                //    ArtistId = artist.Id,
                //    ArtistName = artist.Name,
                //    AlbumCount = await GetAlbumCountByArtistIdAsync(artist.Id).ConfigureAwait(false),
                //    TrackCount = await GetTrackCountByArtistIdAsync(artist.Id).ConfigureAwait(false),
                //    TotalTimeInMs = await GetTotalTimeByArtistIdAsync(artist.Id).ConfigureAwait(false),
                //    TotalPrice = await GetPriceCountByArtistIdAsync(artist.Id).ConfigureAwait(false)
                //};

                var model = new Models.Data.ArtistStatistics
                {
                    ArtistId = artist.Id,
                    ArtistName = artist.Name,
                    AlbumCount = trackSet.Where(t => t.Album!.ArtistId == artist.Id).Select(a=>a.Album).Distinct().Count(),
                    TrackCount = trackSet.Where(t => t.Album!.ArtistId == artist.Id).Count(),
                    TotalTimeInMs = trackSet.Where(t=>t.Album!.ArtistId == artist.Id).Sum(t=>t.Milliseconds),
                    TotalPrice = (double)trackSet.Where(t => t.Album!.ArtistId == artist.Id).Sum(t => t.UnitPrice)
                };

                result.Add(model);
            }


            return result.ToArray();
        }
        
       
        private async Task<int> GetTotalTimeByArtistIdAsync(IdType Id)
        {
            using var trackSet = Context.GetEntitySet<Entities.App.Track>();
            var query = trackSet.ExecuteAsNoTrackingSet();
            var result = await query.Where(t => t.Album!.ArtistId == Id).SumAsync(t => t.Milliseconds).ConfigureAwait(false);
            return result;
        }
        private async Task<int> GetAlbumCountByArtistIdAsync(IdType Id)
        {
            using var albumSet = Context.GetEntitySet<Entities.App.Album>();
            var query = albumSet.ExecuteAsNoTrackingSet();
            var result = await query.Where(a => a.ArtistId == Id).CountAsync().ConfigureAwait(false);
            return result;

            //var querySet = albumSet.ExecuteAsNoTrackingSet().Where(e=> e.ArtistId == Id);
            //var resultTwo = await querySet.ToArrayAsync().ConfigureAwait(false);
            //return resultTwo.Length;
            //return resultTwo.Count();
        }
        private async Task<int> GetTrackCountByArtistIdAsync(IdType Id)
        {
            using var trackSet = Context.GetEntitySet<Entities.App.Track>();
            var query = trackSet.ExecuteAsNoTrackingSet();
            var result = await query.Where(t => t.Album.ArtistId == Id).CountAsync().ConfigureAwait(false);
            return result;
        }
        private async Task<double> GetPriceCountByArtistIdAsync(IdType Id)
        {
            using var trackSet = Context.GetEntitySet<Entities.App.Track>();
            var query = trackSet.ExecuteAsNoTrackingSet();
            var result = await query.Where(t => t.Album.ArtistId == Id).SumAsync(t => t.UnitPrice).ConfigureAwait(false);
            return ((double)result);
        }
    }
}
#endif