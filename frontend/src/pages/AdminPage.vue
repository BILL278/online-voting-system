<script setup>
import { ref, onMounted } from 'vue'
import { api } from '../api'

const items = ref([])
const title = ref('')
const desc = ref('')

const load = async () => {
  const { data } = await api.get('/admin/items')
  items.value = data
}

const createItem = async () => {
  if (!title.value.trim()) return
  await api.post('/admin/items', { title: title.value, description: desc.value })
  title.value = ''; desc.value = ''
  await load()
}

const remove = async (id) => {
  await api.delete(`/admin/items/${id}`)
  await load()
}

onMounted(load)
</script>

<template>
  <div>
    <h1>後台</h1>
    <div>
      <input v-model="title" placeholder="標題" />
      <input v-model="desc"  placeholder="描述" />
      <button @click="createItem">新增</button>
    </div>
    <ul>
      <li v-for="it in items" :key="it.id">
        {{ it.title }}（票數：{{ it.vote_count }}）
        <button @click="remove(it.id)">刪除</button>
      </li>
    </ul>
  </div>
</template>
