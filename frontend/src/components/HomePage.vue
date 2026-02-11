<template>
  <v-container class="home-bg fill-height d-flex align-center justify-center" fluid>
    <v-row class="w-100" align="center" justify="center">
      <v-col cols="12" sm="11" md="8" lg="6" xl="5">
        <v-card class="pa-3 pa-xs-3 pa-sm-6 pa-md-8 home-card" elevation="8" rounded="lg" rounded-lg="xl">
          <div class="title-section mb-2">
            <v-icon color="primary" size="x-large" class="icon-align d-none d-sm-flex">mdi-broom</v-icon>
            
            <v-card-title class="text-h5 text-sm-h4 text-md-h3 font-weight-bold teal--text pa-0">
              Cleaners For You
            </v-card-title>
          </div>
          <v-card-subtitle class="text-center mb-6 text-grey-darken-1 text-caption text-sm-body-2">
            Professional cleaning services for homes and businesses
          </v-card-subtitle>
          <v-divider class="mb-6"></v-divider>
          <v-card-text>
            <ul class="home-features">
              <li><v-icon color="primary" class="mr-2">mdi-check-circle</v-icon> Trusted, background-checked cleaners</li>
              <li><v-icon color="primary" class="mr-2">mdi-check-circle</v-icon> Flexible scheduling and competitive rates</li>
              <li><v-icon color="primary" class="mr-2">mdi-check-circle</v-icon> Eco-friendly products and practices</li>
              <li><v-icon color="primary" class="mr-2">mdi-check-circle</v-icon> Satisfaction guaranteed</li>
            </ul>
            <div class="text-center mt-8">
              <v-btn color="primary" size="x-large" class="px-8 py-4" to="/signup">
                Book a Cleaning
              </v-btn>
            </div>
          </v-card-text>
        </v-card>
      </v-col>
    </v-row>
  </v-container>
</template>

<script setup lang="ts">
// No logic needed for static homepage
</script>

<style scoped>
.home-bg {
  background: linear-gradient(135deg, #ECF0F1 0%, #FFFFFF 60%, #1ABC9C 100%);
  min-height: 100vh;
  padding: 1rem;
}
.home-card {
  background: #FFFFFF;
  border: 2px solid #ECF0F1;
  box-shadow: 0 12px 40px rgba(26, 188, 156, 0.10);
  transition: box-shadow 0.3s ease;
}
.home-card:hover {
  box-shadow: 0 20px 60px rgba(26, 188, 156, 0.15);
}
.teal--text {
  color: #1ABC9C !important;
}
.home-features {
  list-style: none;
  padding: 0;
  margin: 0 0 2rem 0;
  font-size: 1.15rem;
}
.home-features li {
  margin-bottom: 1rem;
  display: flex;
  align-items: flex-start;
  gap: 0.75rem;
}
.title-section {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 1rem;
  flex-wrap: wrap;
  margin-bottom: 1rem;
}
.icon-align {
  display: flex;
  align-items: center;
  flex-shrink: 0;
}
/* Mobile adjustments */
@media (max-width: 600px) {
  .title-section {
    gap: 0.5rem;
  }
  .home-features {
    font-size: 1rem;
  }
  .home-features li {
    margin-bottom: 0.75rem;
  }
}
/* Extra small screens (375px and under) */
@media (max-width: 375px) {
  .home-bg {
    padding: 0.5rem;
  }
  .home-card {
    box-shadow: 0 8px 24px rgba(26, 188, 156, 0.08);
  }
  .title-section {
    gap: 0.25rem;
    margin-bottom: 0.75rem;
  }
  .home-features {
    font-size: 0.9rem;
    margin-bottom: 1rem;
  }
  .home-features li {
    margin-bottom: 0.5rem;
    gap: 0.5rem;
  }
  :deep(.v-btn) {
    padding: 0.5rem 1rem !important;
    font-size: 0.9rem;
  }
}
/* Tablet and up */
@media (min-width: 600px) {
  .home-bg {
    padding: 2rem;
  }
}
</style>
