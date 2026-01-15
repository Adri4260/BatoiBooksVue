<template>
  <div id="messages">
    <div 
      v-for="msg in messageStore.messages" 
      :key="msg.id" 
      :class="['alert', msg.type === 'error' ? 'alert-danger' : 'alert-info']"
    >
      {{ msg.text }}
      <button class="btn-close" @click="messageStore.removeMessage(msg.id)">x</button>
    </div>
  </div>
</template>

<script setup>
import { useMessageStore } from '@/stores/messages';
const messageStore = useMessageStore();
</script>

<style scoped>
/* Estilos para mensajes */
#messages {
  margin: 20px auto;
  max-width: 600px;
}
.alert {
  padding: 10px 15px;
  border-radius: 8px;
  margin-bottom: 10px;
  position: relative;
  display: flex;
  justify-content: space-between;
}
.alert-danger { background-color: #842029; color: white; }
.alert-info { background-color: #cff4fc; color: #055160; }
.btn-close { background: none; border: none; font-weight: bold; cursor: pointer; color: inherit; }
</style>