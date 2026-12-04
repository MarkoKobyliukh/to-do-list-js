import { tasks } from "./data.js";

export function removeTask(id){
 
    const index = tasks.findIndex((task) => task.id === id);
    if (index !== -1) {
        tasks.splice(index, 1);
        console.log(`\nTask with id ${id} is deleted!`);
        return;
    } 
    
    console.log(`\nTask with id ${id} does not exist!`);
}