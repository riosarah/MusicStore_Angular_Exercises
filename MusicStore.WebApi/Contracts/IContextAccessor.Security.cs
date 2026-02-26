//@CodeCopy
#if ACCOUNT_ON
namespace MusicStore.WebApi.Contracts
{
    partial interface IContextAccessor
    {
        string SessionToken { set; }
    }
}
#endif
