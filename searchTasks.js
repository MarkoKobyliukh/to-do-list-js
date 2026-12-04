import { tasks } from "./data.js";
import { showTasks } from "./showTasks.js";


export function searchTasks(keyword){

    const found = tasks.filter((task) => 
        task.title.toLocaleLowerCase().
        includes(keyword.toLocaleLowerCase()));

    if (found.length !== 0){
        console.log(`\nTask(s) with such title "${keyword}"`);
        console.log(`||||||||||||||||||||||||||||||||||||||`);
        console.log(`˅˅˅˅˅˅˅˅˅˅˅˅˅˅˅˅˅˅˅˅˅˅˅˅˅˅˅˅˅˅˅˅˅˅˅˅˅˅`);
        showTasks(found);
    } else {
        console.log(`\nTask with such title "${keyword}" does not exist!`);
    } 
}