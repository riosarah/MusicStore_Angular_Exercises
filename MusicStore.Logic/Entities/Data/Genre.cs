using MusicStore.Logic.Entities.App;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace MusicStore.Logic.Entities.Data
{
    [Table("Genres")]
    [Index(nameof(Name), IsUnique = true)]
    public partial class Genre : EntityObject
    {
        [MaxLength(256)]
        [Required]
        public string Name { get; set; } = string.Empty;

        #region NavigationalProperties

        public List<Album>? Albums { get; set; }=[];
        #endregion NavigationalProperties

        public override string ToString()
        {
            return $"Genre: Id={Id}, Name={Name}";
        }
    }
}
