using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace MusicStore.Logic.Models.Data
{
    public class ArtistStatistics
    {
        public IdType ArtistId { get; init; }
        public String ArtistName { get; init; } = string.Empty;
        public int AlbumCount { get; init; }
        public int TrackCount { get; init; }
        public double TotalPrice { get; init; }
        public long TotalTimeInMs { get; init; }
    }
}
