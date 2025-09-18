<script setup>
import { ref, onMounted } from 'vue'
import { api } from '../api'

const items = ref([])
const selected = ref(new Set())

const load = async () => {
  const { data } = await api.get('/votes/items')
  items.value = data
}

const toggle = (id) => {
  if (selected.value.has(id)) selected.value.delete(id)
  else selected.value.add(id)
}

const submit = async () => {
  await api.post('/votes/cast', { userId: 1, itemIds: Array.from(selected.value) })
  selected.value.clear()
  await load()
}

onMounted(load)
</script>

<template>
  <div>
    <h1>投票</h1>
    <ul>
      <li v-for="it in items" :key="it.id">
        <label>
          <input type="checkbox" :value="it.id" @change="toggle(it.id)" :checked="selected.has(it.id)" />
          {{ it.title }}（票數：{{ it.vote_count }}）
        </label>
      </li>
    </ul>
    <button @click="submit">送出投票</button>
  </div>
</template>
