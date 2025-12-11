<template>
  <main>
      <v-app>
        <v-main>
          <router-view />
        </v-main>
      </v-app>
  </main>
</template>

<!-- App is now a routing shell; no script logic required here -->

<style scoped>
main {
  font-family: system-ui, -apple-system, 'Segoe UI', Roboto, 'Helvetica Neue', Arial;
  padding: 2rem;
}
</style>
