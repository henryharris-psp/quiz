import {Component, Inject, PLATFORM_ID} from '@angular/core';
import {SharedModule} from "../../../shared/shared.module";
import {FormBuilder, FormGroup, Validators} from "@angular/forms";
import {Router} from "@angular/router";
import {AdminService} from "../../services/admin.service";
import {NzNotificationService} from "ng-zorro-antd/notification";
import {isPlatformBrowser} from "@angular/common";

@Component({
  selector: 'app-create-test',
  standalone: true,
  imports: [ SharedModule],
  templateUrl: './create-test.component.html',
  styleUrl: './create-test.component.scss'
})
export class CreateTestComponent {

  constructor(private fb: FormBuilder,private deviceService: AdminService,private notification: NzNotificationService,private router: Router,@Inject(PLATFORM_ID) private platformId: Object) { }

  testForm!: FormGroup;
  ngOnInit() {
    if (isPlatformBrowser(this.platformId)){
      this.testForm = this.fb.group({
        title: [null, Validators.required],
        description: [null, Validators.required],
        time: [null, Validators.required]
      })
    }

  }

  submitForm() {
    if (this.testForm.valid) {
      this.deviceService.createTest(this.testForm.value).subscribe(res=>{
        this.notification.success('SUCCESS',`Test Created Successfully`, { nzDuration: 5000 });
        this.router.navigateByUrl("/admin/dashboard");
      }, error=>{
        this.notification.error('ERROR', `${error.error}`, { nzDuration : 5000 });
      })
    }
  }
}
