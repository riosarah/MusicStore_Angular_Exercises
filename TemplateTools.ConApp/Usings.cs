//@CodeCopy

#if IDINT_ON
global using IdType = System.Int32;
#elif IDLONG_ON
    global using IdType = System.Int64;
#elif IDGUID_ON
    global using IdType = System.Guid;
#else
global using IdType = System.Int32;
#endif
global using Common = MusicStore.Common;
global using CommonModules = MusicStore.Common.Modules;
global using MusicStore.Common.Extensions;
global using CommonStaticLiterals = MusicStore.Common.StaticLiterals;
global using TemplatePath = MusicStore.Common.Modules.Template.TemplatePath;
