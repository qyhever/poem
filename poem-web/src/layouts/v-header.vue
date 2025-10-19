<template>
  <div class="v-header">
    <div class="header-con">
      <img src="@/assets/logo.png" alt="pic" width="48">
      <t-dropdown :min-column-width="88">
        <div class="user">
          <t-button variant="text">jenevie</t-button>
          <ChevronDownIcon :fill-color='"transparent"' :stroke-color='"currentColor"' :stroke-width="2"/>
        </div>
        <t-dropdown-menu>
          <t-dropdown-item>
            <router-link to="/" class="nav-item">首页</router-link>
          </t-dropdown-item>
          <t-dropdown-item>
            <router-link to="/role" class="nav-item">角色</router-link>
          </t-dropdown-item>
          <t-dropdown-item>
            <router-link to="/user" class="nav-item">用户</router-link>
          </t-dropdown-item>
        </t-dropdown-menu>
      </t-dropdown>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'
import { ChevronDownIcon } from 'tdesign-icons-vue-next'

defineOptions({
  name: 'VHeader'
})
</script>

<style scoped>
.v-header {
  z-index: 99;
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  height: 60px;
  background-color: #f5f5f5;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.header-con {
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 20px;
}

.user {
  display: flex;
  align-items: center;
}
.nav-item {
  display: block;
}
</style>