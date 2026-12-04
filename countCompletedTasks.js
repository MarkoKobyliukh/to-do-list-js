import { tasks } from "./data.js";

export function countCompletedTasks(){
    const completed = tasks.filter((task) => task.completed);
    const count = completed.length;

    if (count === 0){
        console.log(`\nThere are no completed tasks`);
        return count;
    }
    console.log(`\nCompleted tasks: ${count}`);
    return count;
    
}

export function countOpenTasks(){
    const open = tasks.filter((task) => !task.completed);
    const count = open.length;

    if (count === 0){
        console.log(`\nThere are no open tasks`);
        return count;
    }
    console.log(`\nOpen tasks: ${count}`);
    return count;
    
}