import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { AuthGuard } from "./guards/auth.guard";
import { LoginComponent } from "./pages/auth/login/login.component";
import { DashboardComponent } from "./pages/dashboard/dashboard.component";
import { LandingComponent } from "./pages/landing/landing.component";
import { GenreListComponent } from "./pages/entities/data/genre-list.component";
import { ArtistListComponent } from "./pages/entities/data/artist-list.component";

const routes: Routes = [
  // Landing Page
  { path: "", component: LandingComponent },

  // Öffentlicher Login-Bereich
  { path: "auth/login", component: LoginComponent },
  {
    path: "dashboard",
    component: DashboardComponent,
    canActivate: [AuthGuard],
  },
  {
    path: "genre-list",
    component: GenreListComponent,
    canActivate: [AuthGuard],
  },
  {
    path: "artist-list",
    component: ArtistListComponent,
    canActivate: [AuthGuard],
  },
  {
    path: "album-list",
    loadComponent: () =>
      import("./pages/entities/app/album-list.component").then(
        (m) => m.AlbumListComponent,
      ),
    canActivate: [AuthGuard],
  },
  {
    path: "track-list",
    loadComponent: () =>
      import("./pages/entities/app/track-list.component").then(
        (m) => m.TrackListComponent,
      ),
    canActivate: [AuthGuard],
  },
  {
    path: "artist-statistics",
    loadComponent: () =>
      import("./pages/artist-statistics/artist-statistics.component").then(
        (m) => m.ArtistStatisticsComponent,
      ),
    canActivate: [AuthGuard],
  },
  {
    path: "album-statistics",
    loadComponent: () =>
      import("./pages/album-statistics/album-statistics.component").then(
        (m) => m.AlbumStatisticsComponent,
      ),
  },
  // Geschützter Bereich mit Dashboard und Unterseiten
  //{ path: 'protected', component: ProtectedListComponent, canActivate: [AuthGuard] },

  // Fallback bei ungültiger URL
  { path: "**", redirectTo: "" },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}
