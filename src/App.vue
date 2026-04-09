<template>
  <div class="app">
    <ChatArea />
    <InputBar />
    <OBIModal />
  </div>
</template>

<script setup>
import ChatArea from './components/ChatArea.vue'
import InputBar from './components/InputBar.vue'
import OBIModal from './components/OBIModal.vue'
</script>

<style>
.app {
  font-family: Arial, sans-serif;
  height: 100vh;
  display: flex;
  flex-direction: column;
}
</style>





