export default {
  template: `
   <div class="auth">
    <div class="auth-wrapper">

    <form class="form" @submit.prevent="onSubmit">

    <div class="form__header">
     <h1 class="header_title">{{ title }}</h1>
    </div>

    <div v-if="mode === 'register'" class="input-group">
     <span class="input-icon">
      <svg width="24" height="24" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2a5 5 0 1 0 0 10 5 5 0 1 0 0-10M5 22h14c1.1 0 2-.9 2-2 0-3.86-3.14-7-7-7h-4c-3.86 0-7 3.14-7 7 0 1.1.9 2 2 2"></path></svg>
     </span>
     <input
     type="text"
     v-model.trim="form.username"
     placeholder="Enter username"/>
    </div>

    <div class="input-group">
     <span class="input-icon">
      <svg width="24" height="24" fill="currentColor" viewBox="0 0 24 24"><path d="M18 3H6C3.79 3 2 4.79 2 7v10c0 2.21 1.79 4 4 4h12c2.21 0 4-1.79 4-4V7c0-2.21-1.79-4-4-4M6 5h12c1.1 0 2 .9 2 2v5h-2.54c-.86 0-1.64.43-2.09 1.14-.74 1.16-2 1.86-3.37 1.86s-2.63-.7-3.37-1.86A2.46 2.46 0 0 0 6.54 12H4V7c0-1.1.9-2 2-2"></path></svg>
     </span>
     <input
     type="email"
     v-model.trim="form.email"
     placeholder="Enter email"/>
    </div>

    <div v-if="mode === 'register'" class="gender-selection">
     <button
     type="button"
     class="btn btn-gender"
     :class="{ active: gender === 'male' }"
     @click="switchGender('male')">
     <svg width="24" height="24" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" class="size-4 shrink-0"><path d="m16.79 5.79-4.32 4.32C11.49 9.41 10.29 9 9 9c-3.31 0-6 2.69-6 6s2.69 6 6 6 6-2.69 6-6c0-1.29-.42-2.49-1.11-3.47l4.32-4.32L21 10V3h-7zM9 19c-2.21 0-4-1.79-4-4s1.79-4 4-4 4 1.79 4 4-1.79 4-4 4"></path></svg>
     Male
     </button>
     <button
     type="button"
     class="btn btn-gender"
     :class="{ active: gender === 'female' }"
     @click="switchGender('female')">
     <svg width="24" height="24" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" class="size-4 shrink-0"><path d="M12 2C8.69 2 6 4.69 6 8c0 2.97 2.17 5.43 5 5.91V16H8v2h3v4h2v-4h3v-2h-3v-2.09c2.83-.48 5-2.94 5-5.91 0-3.31-2.69-6-6-6m0 10c-2.21 0-4-1.79-4-4s1.79-4 4-4 4 1.79 4 4-1.79 4-4 4"></path></svg>
     Female
     </button>
    </div>

    <div class="input-group">
     <span class="input-icon">
      <svg width="24" height="24" fill="currentColor" viewBox="0 0 24 24"><path d="M6 22h12c1.1 0 2-.9 2-2v-9c0-1.1-.9-2-2-2h-1V7c0-2.76-2.24-5-5-5S7 4.24 7 7v2H6c-1.1 0-2 .9-2 2v9c0 1.1.9 2 2 2M9 7c0-1.65 1.35-3 3-3s3 1.35 3 3v2H9z"></path></svg>
     </span>
     <input
     type="password"
     v-model.trim="form.password"
     placeholder="Enter password"/>
    </div>

    <div v-if="mode === 'register'" class="input-group">
     <span class="input-icon">
      <svg width="24" height="24" fill="currentColor" viewBox="0 0 24 24"><path d="M6 22h12c1.1 0 2-.9 2-2v-9c0-1.1-.9-2-2-2h-1V7c0-2.76-2.24-5-5-5S7 4.24 7 7v2H6c-1.1 0-2 .9-2 2v9c0 1.1.9 2 2 2M9 7c0-1.65 1.35-3 3-3s3 1.35 3 3v2H9z"></path></svg>
     </span>
     <input
     type="password"
     v-model.trim="form.passwordConfirm"
     placeholder="Confirm password"/>
    </div>

    <div v-if="mode === 'register'" class="input-group">
    <span class="input-icon">
    <svg width="24" height="24" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M20 5H8.47c-.59 0-1.15.26-1.54.72l-4.7 5.64c-.31.37-.31.91 0 1.28l4.7 5.64c.38.46.94.72 1.54.72H20c1.1 0 2-.9 2-2V7c0-1.1-.9-2-2-2"></path></svg>
    </span>
    <input
    type="text"
    v-model.trim="form.promocode"
    placeholder="Enter promocode"/>
    </div>

    <div class="form__actions">

    <button :type="submit" class="btn active" :disabled="loading || !!validationError">{{ mode === 'login' ? logLabel : regLabel }}</button>
    <button :type="button" class="btn" @click="switchMode(mode === 'login' ? 'register' : 'login')">{{ mode === 'login' ? 'Sign up' : 'Back' }}</button>

    </div>

    </form>

    </div>
   </div>
  `,
  data() {
    return {
      mode: 'login',
      gender: '',
      error: '',
      form: {
        username: '',
        email: '',
        password: '',
        passwordConfirm: '',
        promocode: ''
      }
    }
  },
  computed: {
    title() {
      return this.mode === 'login' ? 'Sign in' : 'Sign up'
    },
    isEmailValid() {
      return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(this.form.email);
    },
    validationError() {
      const { username, email, password, passwordConfirm } = this.form;

      if (!email || !password) return 'You need to fill out the entire form.'

      if (!this.isEmailValid) return "invalid email";

      if (this.mode === 'register') {
        if (username.length < 4) return "username must be at least 4 characters";
        if (password.length < 8) return "Minimum password length - 8 characters";
        if (password !== passwordConfirm) return "Password must contain an uppercase letter";
      }

      return ''
    },
    logLabel() {
      const { email } = this.form

      if (email.length > 0) {
        if (!this.isEmailValid) return 'Invalid email'
      }

      return 'Sign In'
    },
    regLabel() {
      const { username, email, password, passwordConfirm } = this.form

      if (email.length > 0) {
        if (!this.isEmailValid) return 'Invalid email'
      }

      if (this.mode === 'register') {
        if (username.length > 0 && username.length < 4) return 'username must be at least 4 characters'
        if (password.length > 0 && password.length < 8) return 'Minimum password length - 8 characters'
        if (password !== passwordConfirm) return 'Password must contain an uppercase letter'
        if (this.gender != 'male' && this.gender != 'female') return "Select your gender"
      }
      return 'Next'
    },
  },
  methods: {
    onSubmit() {
      const { username, email, password, passwordConfirm } = this.form

      if (!this.isValidEmail(email)) {
        this.error = 'invalid email address'
        return;
      }

      if (password.length < 8) {
        this.error = 'Minimum length - 8 characters'
        return;
      }

      if (this.mode === 'register') {
        if (username.length > 0 && username.length < 8) {
          this.error = 'username must be at least 4 characters'
          return;
        }
        if (password !== passwordConfirm) {
          this.error = 'Password must contain an uppercase letter'
          return;
        }
      }
    },
    isValidEmail(email) {
      return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    },
    switchMode(mode) {
      this.mode = mode;
    },
    switchGender(gender) {
      this.gender = gender;
    }
  }
};
