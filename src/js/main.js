import { createApp } from 'vue'
import auth from './auth.js'

const app = createApp({
  data() {
    return {
      isAuth: true
    }
  },
  components: {
    'auth-form': auth
  }
})

app.mount('#app')
