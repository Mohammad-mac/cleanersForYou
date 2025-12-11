import { createVuetify } from 'vuetify'
import * as components from 'vuetify/components'
import * as directives from 'vuetify/directives'
import '@mdi/font/css/materialdesignicons.css'
import 'vuetify/styles'

export default createVuetify({
  components,
  directives,
  // Theme configuration: define your primary color (and other palette colors)
  theme: {
    defaultTheme: 'light',
    themes: {
      light: {
        colors: {
          primary: '#1ABC9C', // Teal
          secondary: '#ECF0F1', // Light Grey
          accent: '#FFFFFF', // White
          error: '#FF5252',
          info: '#2196F3',
          success: '#4CAF50',
          warning: '#FB8C00',
          teal: '#1ABC9C',
          lightGrey: '#ECF0F1',
          white: '#FFFFFF'
        }
      },
      dark: {
        colors: {
          primary: '#90CAF9'
        }
      }
    }
  }
})
