<script setup>
defineProps({
    skill: { type: Object, required: true },
    checkIcon: { type: String, required: true },
})
</script>

<template>
    <li class="capability-skill">
        <details>
            <summary><img :src="checkIcon" alt="">{{ skill.name }}</summary>
            <p>{{ skill.description }}</p>
        </details>
    </li>
</template>

