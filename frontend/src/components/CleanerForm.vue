<template>
  <div class="form-container">
    <v-container class="form-wrapper d-flex align-center justify-center min-h-100">
      <v-card
        class="form-card pa-8"
        elevation="8"
        max-width="600"
        rounded="lg"
      >
        <v-card-title class="text-h4 font-weight-bold mb-2 text-center">
          <v-icon class="mr-2" color="primary">mdi-briefcase-check</v-icon>
          Cleaner Sign-up
        </v-card-title>
        <p class="text-center text-subtitle-2 mb-6 opacity-75">
          Join our trusted network of professional cleaners
        </p>

        <v-divider class="mb-6"></v-divider>

        <v-card-text>
      <v-form ref="formRef" @submit.prevent="onSubmit">
        <v-row>
          <v-col cols="12" md="6">
            <v-text-field
              v-model="form.name"
              label="Full name"
              required
              outlined
              density="compact"
              prepend-inner-icon="mdi-account"
            />
          </v-col>

          <v-col cols="12" md="6">
            <v-text-field
              v-model="form.email"
              label="Email"
              type="email"
              required
              outlined
              density="compact"
              prepend-inner-icon="mdi-email"
            />
          </v-col>

          <v-col cols="12" md="6">
            <v-text-field
              v-model="form.phone"
              label="Phone"
              type="tel"
              outlined
              density="compact"
              prepend-inner-icon="mdi-phone"
            />
          </v-col>

          <v-col cols="12" md="6">
            <v-text-field
              v-model="form.hourlyRate"
              label="Hourly rate (USD)"
              type="number"
              outlined
              density="compact"
              prepend-inner-icon="mdi-currency-usd"
            />
          </v-col>

          <v-col cols="12">
            <p class="text-subtitle-2 font-weight-medium mb-2">Services offered</p>
            <v-checkbox-group v-model="form.services">
              <v-checkbox label="Standard Cleaning" value="standard" />
              <v-checkbox label="Deep Cleaning" value="deep" />
              <v-checkbox label="Move-in/Move-out" value="move" />
              <v-checkbox label="Commercial" value="commercial" />
            </v-checkbox-group>
          </v-col>

          <v-col cols="12">
            <v-textarea
              v-model="form.notes"
              label="Additional notes"
              rows="3"
              outlined
              density="compact"
              prepend-inner-icon="mdi-note"
            />
          </v-col>

          <v-col cols="12" class="d-flex justify-center gap-3">
            <v-btn
              color="primary"
              size="lg"
              type="submit"
              :loading="isSubmitting"
            >
              <v-icon start>mdi-check-circle</v-icon>
              Submit
            </v-btn>
            <v-btn
              variant="outlined"
              color="primary"
              size="lg"
              type="reset"
            >
              <v-icon start>mdi-refresh</v-icon>
              Clear
            </v-btn>
          </v-col>
        </v-row>
      </v-form>
    </v-card-text>
    </v-card>
    </v-container>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'

interface CleanerFormModel {
  name: string
  email: string
  phone?: string
  hourlyRate?: number | null
  services: string[]
  notes?: string
}

const formRef = ref()
const isSubmitting = ref(false)
const form = ref<CleanerFormModel>({
  name: '',
  email: '',
  phone: '',
  hourlyRate: null,
  services: [],
  notes: ''
})

function validateEmail(email = ''): boolean {
  // very small email check — you can replace with a stricter regex
  return /@/.test(email)
}

function onSubmit(): void {
  // simple validation
  if (!form.value.name.trim()) {
    // eslint-disable-next-line no-alert
    alert('Please enter your name')
    return
  }
  if (!validateEmail(form.value.email)) {
    // eslint-disable-next-line no-alert
    alert('Please enter a valid email')
    return
  }

  isSubmitting.value = true

  // Simulate API call delay
  setTimeout(() => {
    // Convert hourlyRate if it was entered as string
    const payload = {
      ...form.value,
      hourlyRate: form.value.hourlyRate ? Number(form.value.hourlyRate) : null
    }

    // For now, just log payload. Replace this with an API call as needed.
    // eslint-disable-next-line no-console
    console.log('Cleaner signup payload:', payload)
    // eslint-disable-next-line no-alert
    alert('Cleaner information submitted — check console for payload')

    // reset minimal fields
    form.value.name = ''
    form.value.email = ''
    form.value.phone = ''
    form.value.hourlyRate = null
    form.value.services = []
    form.value.notes = ''
    isSubmitting.value = false
  }, 1000)
}
</script>

<style scoped>
.form-container {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 2rem;
}

.form-wrapper {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
}

.form-card {
  background: white;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.15) !important;
  transition: all 0.3s ease;
}

.form-card:hover {
  box-shadow: 0 25px 70px rgba(0, 0, 0, 0.2) !important;
}

:deep(.v-text-field) {
  margin-bottom: 0.5rem;
}

:deep(.v-checkbox-group) {
  padding: 0.5rem 0;
}

:deep(.v-btn) {
  text-transform: uppercase;
  letter-spacing: 0.5px;
  padding: 0.75rem 2rem !important;
}
</style>
