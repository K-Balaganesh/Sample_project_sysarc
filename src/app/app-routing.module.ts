import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LoginComponent } from './components/login/login.component';
import { AdminDashboardComponent } from './components/admin-dashboard/admin-dashboard.component';
import { UserDashboardComponent } from './components/user-dashboard/user-dashboard.component';
import { OcrComponent } from './components/ocr/ocr.component';
import { NameMatchComponent } from './components/name-match/name-match.component';
import { SampleComponent } from './sample/sample.component';
import { UpdatesamplepageComponent} from './updatesamplepage/updatesamplepage.component';

const routes: Routes = [
  { path: 'login', component: LoginComponent },
  { path: 'dashboard', component: AdminDashboardComponent },
  { path: 'user', component: UserDashboardComponent },
  { path: 'ocr', component: OcrComponent },
  { path: 'name-match', component: NameMatchComponent },
   { path: 'sample', component: SampleComponent },
   { path: 'UpdateSamplepage', component: UpdatesamplepageComponent},
  { path: '**', redirectTo: 'login' }
];


@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}
