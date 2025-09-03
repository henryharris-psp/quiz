import {Component, Inject, PLATFORM_ID} from '@angular/core';
import {SharedModule} from "../../../shared/shared.module";
import {AdminService} from "../../services/admin.service";
import {ActivatedRoute} from "@angular/router";
import {isPlatformBrowser} from "@angular/common";

@Component({
  selector: 'app-view-test',
  standalone: true,
  imports: [SharedModule],
  templateUrl: './view-test.component.html',
  styleUrl: './view-test.component.scss'
})
export class ViewTestComponent {

  questions: any[] = [];
  testId: any;

  constructor(private adminService: AdminService,private activatedRoute: ActivatedRoute,@Inject(PLATFORM_ID) private platformId: Object) {
  }

  ngOnInit() {
    if (isPlatformBrowser(this.platformId)) {
      this.activatedRoute.paramMap.subscribe(params =>{
        this.testId = +params.get('id');

        this.adminService.getTestQuestions(this.testId).subscribe(res =>{
          this.questions = res.questions;
          console.log(this.questions);
        })
      })
    }
  }
}
