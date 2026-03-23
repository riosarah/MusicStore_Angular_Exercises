using MusicStore.Logic.Entities.Data;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace MusicStore.Logic.Entities.App
{
    [Table("Tracks")]
    public partial class Track : EntityObject
    {
        [MaxLength(512)]
        [Required]
        public string Title { get; set; } = string.Empty;
        [Required]
        public int AlbumId { get; set; }
        [Required]
        public int GenreId { get; set; }
        [Required]
        public int ArtistId { get; set; }
        [MaxLength(512)]
        [Required]
        public string? Composer { get; set; }
        public int Milliseconds { get; set; }
        public int Bytes { get; set; }
        public decimal UnitPrice { get; set; }
        #region NavigationalProps
        public Album? Album { get; set; }
        public Genre? Genre { get; set; }
        public Artist? Artist { get; set; }
        #endregion NavigationalProps

        public override string ToString()
        {
            return $"Track: Id={Id}, Title={Title}, AlbumId={AlbumId}, GenreId={GenreId}, Composer={Composer}, Milliseconds={Milliseconds}, Bytes={Bytes}, UnitPrice={UnitPrice}";
        }
    }
}
