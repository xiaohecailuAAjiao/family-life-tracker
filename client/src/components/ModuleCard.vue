<template>
  <component
    :is="disabled ? 'div' : 'router-link'"
    :to="disabled ? undefined : to"
    class="group relative bg-white rounded-2xl p-5 border border-gray-100 shadow-sm hover:shadow-md transition-all duration-300 cursor-pointer overflow-hidden"
    :class="disabled ? 'opacity-60 cursor-not-allowed' : 'hover:-translate-y-1 hover:border-[#4A90D9]/20'"
  >
    <!-- Background decoration -->
    <div
      class="absolute -right-4 -top-4 w-24 h-24 rounded-full opacity-10 group-hover:opacity-15 transition-opacity duration-300"
      :style="{ backgroundColor: color }"
    />

    <!-- Icon -->
    <div
      class="w-12 h-12 rounded-xl flex items-center justify-center mb-3 transition-transform duration-300 group-hover:scale-110"
      :style="{ backgroundColor: `${color}15`, color: color }"
    >
      <slot name="icon">
        <component :is="icon" class="w-6 h-6" />
      </slot>
    </div>

    <!-- Content -->
    <h3 class="text-base font-semibold text-gray-700 mb-1">{{ title }}</h3>
    <p class="text-xs text-gray-400 leading-relaxed">{{ description }}</p>

    <!-- Arrow indicator -->
    <div v-if="!disabled" class="absolute right-4 bottom-4 opacity-0 group-hover:opacity-100 transition-all duration-200 translate-x-2 group-hover:translate-x-0">
      <ChevronRight class="w-4 h-4 text-[#4A90D9]" />
    </div>

    <!-- Disabled overlay badge -->
    <div v-if="disabled" class="absolute top-3 right-3">
      <Lock class="w-3.5 h-3.5 text-gray-300" />
    </div>
  </component>
</template>

<script setup lang="ts">
import { ChevronRight, Lock } from 'lucide-vue-next'

defineProps<{
  title: string
  description: string
  icon: any
  color?: string
  to?: string
  disabled?: boolean
}>()
</script>
