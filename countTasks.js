import { tasks } from "./data.js";

export function countTasks(tasks){
    const tasksCount = tasks.length;
    if (tasksCount > 0){
        console.log(`\nTotal tasks: ${tasksCount}`);
        return tasksCount;
    } else {
        console.log(`\nThere are no tasks!`);
        return tasksCount;
    }
}