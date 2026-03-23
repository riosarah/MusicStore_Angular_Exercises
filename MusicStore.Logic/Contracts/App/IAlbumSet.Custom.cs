#if GENERATEDCODE_ON
namespace MusicStore.Logic.Contracts.App
{
    public partial interface IAlbumSet : IEntitySet<Entities.App.Album>
    {
        Task<Models.App.AlbumStatistics[]> CalculateAlbumStatistics();
    }
}
#endif