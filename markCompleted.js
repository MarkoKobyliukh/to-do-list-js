import { tasks } from "./data.js";

export function markCompleted(id){
    for (const task of tasks) {
        if (task.id === id){
            if (task.completed === false) {
                task.completed = true;
                console.log(`\nTask with id ${id} is marked completed!`);
            } else {
                console.log(`\nTask with id ${id} is already completed!`);
            }
            return;
        } 
    }

    console.log(`\nTask with id ${id} does not exist!`);
}