<template>
  <div :id="uid" :data-jtemplate="jsonStr" />
</template>

<script setup lang="ts">
import { computed, ref, onMounted, onBeforeUnmount, watch } from 'vue'
import { loadLocalScript } from './loader'

const props = withDefaults(defineProps<{
  modelValue: any
}>(), {})

const emit = defineEmits<{
  'update:modelValue': [json: any]
  'update:html': [html: string]
}>()

const uid = `eb-${Math.random().toString(36).slice(2, 9)}`
const jsonStr = computed(() => JSON.stringify(props.modelValue))

function onUpdate(e: Event) {
  const { json, html } = (e as CustomEvent).detail
  emit('update:modelValue', json)
  emit('update:html', html)
}

onMounted(() => {
  loadLocalScript()
  // original script looks for id="root"; give it our node
  const el = document.getElementById(uid)!
  el.id = 'root'
  window.addEventListener('emailOutput:updated', onUpdate)
})

onBeforeUnmount(() => {
  window.removeEventListener('emailOutput:updated', onUpdate)
})

watch(
    () => props.modelValue,
    () => { /* reactive data-jtemplate handled by attribute binding */ },
    { deep: true }
)
</script>