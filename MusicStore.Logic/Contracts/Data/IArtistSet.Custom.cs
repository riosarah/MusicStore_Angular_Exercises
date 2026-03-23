#if GENERATEDCODE_ON
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace MusicStore.Logic.Contracts.Data
{
    public partial interface IArtistSet
    {
        Task<Models.Data.ArtistStatistics[]> CalculateStatisticsAsync();
    }
}
#endif