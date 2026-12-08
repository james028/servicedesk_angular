import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';

import { AuthFacade } from '../../services/auth.facade';

@Component({
  selector: 'app-login-page',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './login-page.component.html',
  styleUrl: './login-page.component.scss',
})
export class LoginPageComponent {
  submitting = false;
  errorMessage = '';
  private formBuilder = inject(FormBuilder);
  form = this.formBuilder.nonNullable.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(6)]],
  });
  private authFacade = inject(AuthFacade);
  private router = inject(Router);

  submit() {
    // if (this.form.invalid || this.submitting) {
    //   return;
    // }

    this.submitting = true;

    console.log(this.form.getRawValue());

    this.authFacade.login(this.form.getRawValue()).subscribe({
      next: () => {
        this.router.navigate(['/tickets']);
      },
      error: () => {
        this.submitting = false;
        this.errorMessage = 'Invalid credentials';
      },
    });
  }
}
