import {Component, Inject, PLATFORM_ID} from '@angular/core';
import {SharedModule} from "../../../shared/shared.module";
import {AdminService} from "../../services/admin.service";
import {isPlatformBrowser} from "@angular/common";

@Component({
  selector: 'app-view-test-results',
  standalone: true,
  imports: [SharedModule],
  templateUrl: './view-test-results.component.html',
  styleUrl: './view-test-results.component.scss'
})
export class ViewTestResultsComponent {

  resultData: any;

  constructor(private adminService: AdminService,@Inject(PLATFORM_ID) private platformId: Object) {
  }

  ngOnInit() {
    if (isPlatformBrowser(this.platformId)) {
      this.getTestResults();
    }

  }

  getTestResults() {
    this.adminService.getTestResults().subscribe(res => {
      this.resultData = res;
      console.log(this.resultData);
    })
  }
}
