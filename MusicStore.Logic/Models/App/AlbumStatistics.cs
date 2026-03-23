using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace MusicStore.Logic.Models.App
{
    public class AlbumStatistics
    {
        public IdType AlbumId { get; init; }

        public string AlbumName { get; init; }=string.Empty;
        public IdType ArtistId { get; init; }
        public string ArtistName { get; init; } = string.Empty;

        public int TotalTracks { get; init; }
        public long TotalTimeInMs { get; init; }
        public decimal TotalPrize { get; init; }
    }
}
