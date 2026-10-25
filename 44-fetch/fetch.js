function func1() {
  fetch('fetch.txt')
  .then(response => console.log(response))
  .catch(err => console.log(err))
}

func1();


function func2() {
  fetch('fetch.txt')
  .then(response => response.text())
  .then(data => console.log(data))
  .catch(err => console.log(err))
}

func2();


function func3() {
  fetch('fetch.json')
  .then(response => console.log(response))
  .catch(err => console.log(err))
}

func3();


function func4() {
  fetch('fetch.json')
  .then(response => response.json())
  .then(data => console.log(data))
  .catch(err => console.log(err))
}

func4();