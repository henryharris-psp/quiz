import { Component } from '@angular/core';
import {FormBuilder, FormGroup, ReactiveFormsModule, Validators} from "@angular/forms";
import {NzMessageService} from "ng-zorro-antd/message";
import { Router } from '@angular/router';
import {NzRowDirective} from "ng-zorro-antd/grid";
import {NzFormControlComponent, NzFormDirective} from "ng-zorro-antd/form";
import {NzInputDirective} from "ng-zorro-antd/input";
import {NzButtonComponent} from "ng-zorro-antd/button";
import {SharedModule} from "../../shared/shared.module";
import {AuthService} from "../services/auth.service";

@Component({
  selector: 'app-signup',
  standalone: true,
  imports: [SharedModule, NzRowDirective, ReactiveFormsModule, NzFormControlComponent, NzFormDirective, NzInputDirective, NzButtonComponent],
  templateUrl: './signup.component.html',
  styleUrl: './signup.component.scss'
})
export class SignupComponent {

    constructor(private fb: FormBuilder,
                private message: NzMessageService,
                private router: Router,
                private authService: AuthService) {}

    validateForm!: FormGroup;

   ngOnInit(): void {
    this.validateForm = this.fb.group({
      email:    [null, Validators.required, Validators.email],
      password: [null, Validators.required],
      name:     [null, Validators.required]
    });
  }

    submitForm(){
      this.authService.register(this.validateForm.value).subscribe(res=>{
        this.message.success(`Sign up successfully!`, {nzDuration: 5000});
        this.router.navigateByUrl('/login');
      }, error => {
        this.message.error(
          `${error.error}`,
          {nzDuration:5000}
        );
      })
    }
}
