import { Component } from '@angular/core';
import {Router, RouterLink, RouterLinkActive, RouterOutlet} from '@angular/router';
import {NzHeaderComponent} from "ng-zorro-antd/layout";
import {NzRowDirective} from "ng-zorro-antd/grid";
import {NzButtonComponent} from "ng-zorro-antd/button";
import {SharedModule} from "./modules/shared/shared.module";
import {UserStorageService} from "./modules/auth/services/user-storage.service";

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, NzHeaderComponent, NzRowDirective, RouterLink, NzButtonComponent, RouterLinkActive,SharedModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  title = 'quizWeb';

  isUserLoggedIn = UserStorageService.isUserLoggedIn();
  isAdminLoggedIn = UserStorageService.isAdminLoggedIn();

  constructor(private router: Router) {}
  ngOnInit(){
    this.router.events.subscribe((event: any) => {
      this.isUserLoggedIn = UserStorageService.isUserLoggedIn();
      this.isAdminLoggedIn = UserStorageService.isAdminLoggedIn();

    })
  }

  logout() {
    UserStorageService.signOut();
    this.router.navigateByUrl('/login');

  }
}
