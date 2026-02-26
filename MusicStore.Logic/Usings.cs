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
global using CommonEnums = MusicStore.Common.Enums;
global using CommonContracts = MusicStore.Common.Contracts;
global using CommonModels = MusicStore.Common.Models;
global using CommonModules = MusicStore.Common.Modules;
global using MusicStore.Common.Extensions;
global using System.ComponentModel.DataAnnotations;
global using System.ComponentModel.DataAnnotations.Schema;
global using Microsoft.EntityFrameworkCore;
global using Validator = MusicStore.Common.Modules.Validations.Validator;

