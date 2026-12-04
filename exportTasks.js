import { tasks } from "./data.js";

export function exportTasks(){
    console.log('\n')
    return JSON.stringify(tasks);
}