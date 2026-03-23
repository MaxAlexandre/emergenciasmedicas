<template>
    <div>
        Lista Itens {{ tipo }}
        <br>
        <item />
    </div>
</template>

<script>
import Item from "./Item.vue"

export default {
    name: 'ListaItens',
    components: { 
        Item
    },
    props: {
        tipo: String
    }
}
</script>