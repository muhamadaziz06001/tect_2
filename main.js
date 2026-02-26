let users = [
  {id: 1, name: "Вася"},
  {id: 2, name: "Петя"},
  {id: 3, name: "Маша"}
];

let f = users.filter(user => user.id > 1);

console.log(f);
