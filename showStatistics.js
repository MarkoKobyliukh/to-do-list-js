import { completionRate } from "./completionRate.js";
import { countOpenTasks } from "./countCompletedTasks.js";


export function showStatistics(){
    console.log('\n\n---- STATISTICS ----');
    completionRate();
    countOpenTasks();
    console.log('--------------------\n');
}