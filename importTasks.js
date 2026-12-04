import { tasks } from "./data.js";

export function importTasks(jsonString){
    console.log('\n')
    return JSON.parse(jsonString);
}