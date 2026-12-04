export function showTasks(tasks){

    if (tasks.length === 0){
        console.log(`\n---- TASKS ----`)
        console.log(`  !- EMPTY -!`);
        return;
    } 
    let status;
    console.log(`\n---- TASKS ----`)
    for (const task of tasks){
        status = (task.completed) ? '[*]' : '[ ]';
        console.log(`${status} ${task.id} - ${task.title}`);
}}