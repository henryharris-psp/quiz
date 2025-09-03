import {Component, Inject, PLATFORM_ID} from '@angular/core';
import {SharedModule} from "../../../shared/shared.module";
import {TestService} from "../../services/test.service";
import {isPlatformBrowser} from "@angular/common";

@Component({
  selector: 'app-view-test-results',
  standalone: true,
  imports: [SharedModule],
  templateUrl: './view-test-results.component.html',
  styleUrl: './view-test-results.component.scss'
})
export class ViewTestResultsComponent {

  dataSet: any;

  constructor(private testService: TestService,@Inject(PLATFORM_ID) private platformId: Object) {
  }

  ngOnInit() {
    if (isPlatformBrowser(this.platformId)){
      this.getTestResults();
    }
  }

  getTestResults() {
    this.testService.getMyTestResults().subscribe(res => {
      this.dataSet = res;
      console.log(this.dataSet);
    })
  }
}

