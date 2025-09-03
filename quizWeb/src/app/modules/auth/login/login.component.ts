import { Component } from '@angular/core';
import {SharedModule} from "../../shared/shared.module";
import {FormBuilder, FormGroup, ReactiveFormsModule,Validators} from "@angular/forms";
import {Router} from "@angular/router";
import {AuthService} from "../services/auth.service";
import {NzMessageService} from "ng-zorro-antd/message";
import {NzRowDirective} from "ng-zorro-antd/grid";
import {NzFormControlComponent, NzFormDirective} from "ng-zorro-antd/form";
import {UserStorageService} from "../services/user-storage.service";

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [SharedModule,NzRowDirective, ReactiveFormsModule, NzFormDirective],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss'
})
export class LoginComponent {

  constructor(private fb: FormBuilder,private authService:AuthService,private message: NzMessageService,private router: Router) {
  }

  validateForm!: FormGroup;
  ngOnInit() {
    this.validateForm = this.fb.group({
      email: [null, Validators.required, Validators.email],
      password: [null, Validators.required]
    });
  }

  submitForm(){
    this.authService.login(this.validateForm.value).subscribe(res=>{
        this.message.success(`Login Success.`, { nzDuration: 5000});
        const user = {
          id: res.id,
          role: res.role
        }
        UserStorageService.saveUser(user);
        if (UserStorageService.isAdminLoggedIn()){
          this.router.navigateByUrl('admin/dashboard');
        } else if(UserStorageService.isUserLoggedIn()){
          this.router.navigateByUrl('user/dashboard');
        }
    }, error=>{
      this.message.error(`Bad Credentials`, {nzDuration: 5000});
    });
  }
}
