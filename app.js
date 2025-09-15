
    let App = [];
    let btn = document.querySelector('#btn');
    let inp = document.querySelector('#inp');
    let taskList = document.querySelector('#taskList');

    btn.addEventListener('click', function () {
      let value = inp.value.trim().toUpperCase();
      inp.value = "";

      if (value === 'ADD') {
        let task = prompt('Enter task:');
        if (task) {
          App.push(task);
          alert('Task added');
        }

      } else if (value === 'LIST') {
        taskList.innerHTML = '';
        App.forEach((task, index) => {
          let li = document.createElement('li');
          li.innerText = `${index}: ${task}`;
          taskList.appendChild(li);
        });

      } else if (value === 'DELETE') {
        let idx = prompt('Enter index to delete:');
        idx = parseInt(idx);
        if (!isNaN(idx) && idx >= 0 && idx < App.length) {
          App.splice(idx, 1);
          alert('Task deleted');
        } else {
          alert('Invalid index');
        }

      } else if (value === 'QUIT') {
        alert('Goodbye!');
      } else {
        alert('Please enter a valid command: ADD, LIST, DELETE, QUIT');
      }
    });
  