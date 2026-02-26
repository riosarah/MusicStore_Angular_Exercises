using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace MusicStore.Logic.Entities.Data
{
    [Table("Artists")]
    [Index(nameof(Name), IsUnique = true)]
    public partial class Artist : EntityObject
    {
        [MaxLength(512)]
        [Required]
        public string Name { get;set; } = string.Empty;

        public override string ToString()
        {
            return $"Artist: Id={Id}, Name={Name}";
        }

    }
}
