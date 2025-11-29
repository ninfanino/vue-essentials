<template>
    <div>
        <AppHeader />
        <div class="ui container">
            <RouterView />
        </div>
    </div>
</template>

<script>
import AppHeader from './components/AppHeader.vue';

export default {
    name: 'App',
    components: {
        AppHeader
    }
}
</script>

<style scoped>
.container {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
}
</style>