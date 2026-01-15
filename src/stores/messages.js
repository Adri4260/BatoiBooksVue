import { defineStore } from "pinia";
import { ref } from "vue";

export const useMessageStore = defineStore("messages", () => {
  const messages = ref([]);

  function addMessage(text, type = "info") {
    const id = Date.now();
    messages.value.push({ id, text, type });

    if (type !== "error") {
      setTimeout(() => {
        removeMessage(id);
      }, 3000);
    }
  }

  function removeMessage(id) {
    messages.value = messages.value.filter((m) => m.id !== id);
  }

  return { messages, addMessage, removeMessage };
});
