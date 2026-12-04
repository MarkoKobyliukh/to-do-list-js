import { tasks } from "./data.js";
import { showTasks } from "./showTasks.js";

export function sortByName(){
    const sorted = tasks.sort((a, b) => 
        a.title.localeCompare(b.title));
    console.log('\n\n---- Sorted ---')
    showTasks(sorted);
}