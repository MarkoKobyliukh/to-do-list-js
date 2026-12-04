import { tasks } from "./data.js";

export function  addTask(title) {

    if (title.length === 0 || title.trim() === '') {
        console.log(`\nTask with title "${title}" can't be added!`);
        return;
    } 
    const nextId = tasks.length > 0 
    ? Math.max(...tasks.map((task) => task.id)) + 1 : 1;

    tasks.push({
        id: nextId,
        title: title,
        completed: false
    });

    console.log(`\nTask with title "${title}" added successfully!`);
}