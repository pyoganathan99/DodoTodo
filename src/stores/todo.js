import { defineStore } from 'pinia';
import { ref } from 'vue';

export const useTodoStore = defineStore('todos', () => {
    const initial = new Map();
    initial.set('inbox', []);
    initial.set('todo', []);

    const lists = ref(initial);

    function items() {
        return lists.value.get('inbox');
    }

    function itemsInCategory(listName) {
        if (!lists.value.has(listName)) {
            throw new Error('List by name not found');
        }

        return lists.value.get(listName);
    }

    function addItem(listName, item) {
        if (!lists.value.has(listName)) {
            throw new Error('List by name not found');
        }

        lists.value.get(listName).push(item);
    }

    return { lists, items, addItem, itemsInCategory };
});