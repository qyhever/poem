<template>
  <div>
    <div>
      <t-calendar theme="card" :is-show-weekend-default="true" />
    </div>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'

defineOptions({
  name: 'HomeView'
})
</script>