<template>
  <div class="basic-layout">
    <!-- <VHeader /> -->
     <PoHead /> 
    <div class="basic-layout-main">
      <router-view></router-view>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'
// import VHeader from './v-header.vue'

defineOptions({
  name: 'BasicLayout'
})
</script>

<style scoped>
.basic-layout {
  padding-top: 60px;
}
</style>