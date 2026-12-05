<template>
  <ModGameTypingPlay ref="typingPlay" @menu="navigator.backOrGameMenu()" />
</template>

<script setup lang="ts">
const route = useRoute()
const id = route.query.id as string

const navigator = useNavigator()
const typingPlay = useTemplateRef('typingPlay')

const { setting } = useGameSetting()
const { problems, retrieveProblemDetail } = useProblems()

onMounted(async () => {
  if (!problems.value.some((p) => p.id === id)) {
    return await navigator.backOrGameMenu()
  }

  const problem = await retrieveProblemDetail({ id }).catch(() => null)
  if (!problem) {
    return await navigator.backOrGameMenu()
  }

  setting.value.problemId = id

  typingPlay.value?.start({ problem })
})

useHead({
  title: id ? `タイピング No.${id}` : 'タイピング',
})
</script>
