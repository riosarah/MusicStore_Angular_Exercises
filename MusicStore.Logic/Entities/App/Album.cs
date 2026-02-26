using MusicStore.Logic.Entities.Data;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace MusicStore.Logic.Entities.App
{
    [Table("Album")]
    [Index(nameof(Title), IsUnique = true)]
    public partial class Album: EntityObject
    {
        [MaxLength(512)]
        [Required]
        public string Title { get; set; } = string.Empty;
        [Required]
        public int ArtistId { get; set; }

        #region NavigationalProperties
        public Artist? Artist { get; set; }
        public List<Track>? Tracks { get; set; } = [];
        #endregion NavigationalProperties

        public override string ToString()
        {
            return $"Album: Id={Id}, Title={Title}, ArtistId={ArtistId}";
        }
    }
}
