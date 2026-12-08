<template>
  <div class="hc-container">
    <div class="hc-card vpv-card-base hc-card--header">
      <span v-if="loaded && communities.length" class="hc-meta"
        >{{ communities.length }} communities</span
      >
      <button
        class="hc-refresh"
        type="button"
        :disabled="loading"
        aria-label="Refresh the hidden communities list"
        @click="load"
      >
        {{ loading ? 'Loading…' : 'Refresh' }}
      </button>
    </div>

    <div class="hc-card vpv-card-base hc-card--list">
      <p v-if="loading && !loaded" class="hc-status hc-status--dim">
        Loading the community list…
      </p>

      <p v-else-if="error" class="hc-status hc-status--error" role="status">
        {{ errorMessage }}
      </p>

      <ul v-else-if="communities.length" class="hc-list">
        <li v-for="c in communities" :key="c.href" class="hc-item">
          <a
            :href="c.href"
            :rel="c.external ? 'noopener noreferrer' : undefined"
            >{{ c.label }}</a
          >
        </li>
      </ul>

      <p v-else class="hc-status hc-status--dim">
        The list is currently empty.
      </p>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'

const props = defineProps({
  listUrl: { type: String, required: true },
  viewInstance: { type: String, required: true },
  errorMessage: {
    type: String,
    default:
      "Couldn't load the community list right now. Please try again later.",
  },
})

const communities = ref([])
const loading = ref(false)
const loaded = ref(false)
const error = ref(false)

function parseLine(raw) {
  const line = raw.trim()
  if (!line || line.startsWith('#')) return null
  let url
  try {
    url = new URL(line)
  } catch {
    return null
  }
  const path = url.pathname
  const cIndex = path.indexOf('/c/')
  if (cIndex !== -1) {
    const name = path.slice(cIndex + 3).replace(/\/+$/, '')
    const instance = url.host
    return {
      label: `!${name}@${instance}`,
      href: `https://${props.viewInstance}/c/${name}@${instance}`,
      external: false,
    }
  }
  // Microblogging
  const handle = path.replace(/^[/@]+|[/@]+$/g, '')
  return {
    label: `@${handle}@${url.host}`,
    href: url.href,
    external: true,
  }
}

async function load() {
  loading.value = true
  error.value = false
  try {
    const res = await fetch(props.listUrl, { cache: 'no-store' })
    if (!res.ok) throw new Error(`HTTP ${res.status}`)
    const text = await res.text()
    const parsed = [...new Set(text.split(/\r?\n/))]
      .map(parseLine)
      .filter(Boolean)
    // Keep the source order: the list is already grouped by instance, then
    // community.
    communities.value = parsed
    loaded.value = true
  } catch {
    error.value = true
  } finally {
    loading.value = false
  }
}

onMounted(load)
</script>

<style scoped>
.hc-container {
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 10px;
  border-radius: 18px;
  border: 2px solid var(--vp-c-divider);
  background-color: var(--vp-c-bg-soft);
  box-shadow: inset 0 1px 4px rgba(0, 0, 0, 0.05);
  margin: 16px 0;
  max-width: 100%;
}

.hc-card {
  padding: 12px 16px;
  max-width: 100%;
  overflow-x: auto;
}

.hc-card--header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  overflow-x: visible;
}

.hc-card--list {
  background-color: var(--vp-c-bg);
}

.hc-meta {
  font-size: 0.9rem;
  color: var(--vp-c-text-3);
}

.hc-refresh {
  font-size: 0.9rem;
  font-weight: 500;
  padding: 4px 12px;
  border-radius: 20px;
  border: 1px solid var(--vp-c-border);
  background-color: var(--vp-c-bg-soft);
  color: var(--vp-c-text-2);
  cursor: pointer;
  transition:
    border-color 0.25s,
    color 0.25s;
}

.hc-refresh:hover:not(:disabled) {
  border-color: var(--vp-c-brand-1);
  color: var(--vp-c-brand-1);
}

.hc-refresh:disabled {
  opacity: 0.6;
  cursor: default;
}

.hc-list {
  margin: 0;
  padding: 0;
  list-style: none;
  font-size: 0.95rem;
  line-height: 1.7;
  word-break: break-word;
}

.hc-status {
  margin: 8px 0;
  font-size: 0.95rem;
}

.hc-status--dim {
  color: var(--vp-c-text-3);
}

.hc-status--error {
  color: var(--vp-c-text-3);
  font-style: italic;
}
</style>
