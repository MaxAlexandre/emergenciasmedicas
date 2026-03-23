import { createRouter, createWebHistory } from 'vue-router'


import ListaItens from "./components/ListaItens.vue";
import Index from "./components/Index.vue";

const routes = [
    {
        path: '/',
        component: Index,
        children: [
            {
                path: 'profissionais/:tipo',
                name: 'profissionais',
                props: true,
                components: {
                    profissionais: ListaItens
                }
            },
            {
                path: 'equipamentos/:tipo',
                name: 'equipamentos',
                props: true,
                components: {
                    equipamentos: ListaItens
                }
            }
        ]
    }
]
const router = createRouter({
    history: createWebHistory(),
    routes
})

export default router