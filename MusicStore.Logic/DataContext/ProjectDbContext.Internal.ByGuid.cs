//@CodeCopy
#if EXTERNALGUID_ON

using MusicStore.Logic.Entities;

namespace MusicStore.Logic.DataContext
{
    partial class ProjectDbContext
    {
        static partial void BeforeSaveChanges(ChangedEntry changedEntry)
        {
            if (changedEntry.State == EntityState.Added)
            {
                if (changedEntry.Entry.Entity is EntityObject eo && eo.Guid == Guid.Empty)
                {
                    eo.Guid = Guid.NewGuid();
                }
            }
        }
    }
}
#endif
