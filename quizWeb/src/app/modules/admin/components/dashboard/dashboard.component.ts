import {Component, Inject, PLATFORM_ID} from '@angular/core';
import {SharedModule} from "../../../shared/shared.module";
import {NzNotificationService} from "ng-zorro-antd/notification";
import {AdminService} from "../../services/admin.service";
import {isPlatformBrowser} from "@angular/common";

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [SharedModule],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss'
})
export class DashboardComponent {

  test = [];

  constructor(private notification : NzNotificationService, private testService: AdminService,@Inject(PLATFORM_ID) private platformId: Object) {
  }

  ngOnInit() {
    if (isPlatformBrowser(this.platformId)) {
      this.getAllTests();
    }

  }

  getAllTests() {
    this.testService.getAllTest().subscribe(res => {
      this.test = res;
    }, error => {
      this.notification.error('ERROR', `Something went wrong while getting all tests`, { nzDuration : 5000});
    })
  }

  getFormattedTime(time): string {
      const minutes = Math.floor(time/60);
      const seconds = time%60;
      return `${minutes} minutes:${seconds} seconds`;

  }
}
