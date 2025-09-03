import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import {DashboardComponent} from "./components/dashboard/dashboard.component";
import {TakeTestComponent} from "./components/take-test/take-test.component";
import {ViewTestResultsComponent} from "./components/view-test-results/view-test-results.component";

const routes: Routes = [
  { path: 'dashboard', component: DashboardComponent },
  { path: 'take-test/:id', component: TakeTestComponent },
  { path: 'view-test-results', component: ViewTestResultsComponent }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class UserRoutingModule { }
