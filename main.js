import { tasks } from "./data.js";
import { addTask } from "./addTask.js";
import { showTasks } from "./showTasks.js";
import { markCompleted } from "./markCompleted.js";
import { removeTask } from "./removeTask.js";
import { searchTasks } from "./searchTasks.js";
import { sortByName } from "./sortByName.js";
import { showStatistics } from "./showStatistics.js";
import { exportTasks } from "./exportTasks.js";
import { importTasks } from "./importTasks.js";


function section(number, title) {
    console.log(`\n\n==================================================`);
    console.log(`  STEP ${number}: ${title}`);
    console.log(`==================================================`);
}


/* 1. The starting data, straight from data.js */
section(1, 'THE STARTING LIST');
showTasks(tasks);


/* 2. Adding valid tasks - ids are generated automatically */
section(2, 'ADDING NEW TASKS');
addTask('Eat breakfast');
addTask('Water the plants');
addTask('Drink water');
showTasks(tasks);


/* 3. The same function refuses empty and whitespace-only titles */
section(3, 'VALIDATION - BAD TITLES ARE REJECTED');
addTask('');
addTask('     ');
showTasks(tasks);


/* 4. Three different outcomes of the same function */
section(4, 'MARKING TASKS AS COMPLETED');
markCompleted(1);
markCompleted(2);
markCompleted(99);
showTasks(tasks);


/* 5. Alphabetical order, case-insensitive */
section(5, 'SORTING BY NAME');
sortByName();


/* 6. Partial, case-insensitive match - a hit and a miss */
section(6, 'SEARCHING BY KEYWORD');
searchTasks('WATER');
searchTasks('pizza');


/* 7. Removing an existing task and a missing one */
section(7, 'REMOVING TASKS');
removeTask(4);
removeTask(99);
showTasks(tasks);


/* 8. The full report - it prints every counter exactly once */
section(8, 'STATISTICS');
showStatistics();


/* 9. The list converted to JSON text and read back into objects */
section(9, 'EXPORT AND IMPORT');
const exportedJSON = exportTasks();
console.log('Exported JSON string:');
console.log(exportedJSON);

const importedTasks = importTasks(exportedJSON);
console.log('Imported back as objects:');
console.log(importedTasks);


/* 10. Deleting everything to show how the app behaves when empty */
section(10, 'THE EMPTY LIST');
const remainingIds = tasks.map((task) => task.id);
for (const id of remainingIds) {
    removeTask(id);
}
showTasks(tasks);
showStatistics();
