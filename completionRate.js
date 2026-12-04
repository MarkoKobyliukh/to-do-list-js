import { countCompletedTasks } from "./countCompletedTasks.js";
import { countTasks } from "./countTasks.js";
import { tasks } from "./data.js";

export function completionRate(){
    const total = countTasks(tasks);
    const completed = countCompletedTasks();
    if (total === 0 || completed === 0){
        console.log(`\nCompletion Rate: 0%`);
        return;
    }
    const completedRate = Math.round(completed * 100 / total);
    console.log(`\nCompletion Rate: ${completedRate}%`);
}