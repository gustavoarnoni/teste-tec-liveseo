type User = { //tipagem das infos do usuário
    id: number;
    name: string;
    age: number;
}

const users = [ //array de usuários
    { id: 1, name: "Ana", age: 25 },
    { id: 2, name: "Pedro", age: 30 },
    { id: 3, name: "Maria", age: 22 }
];

function getNameAbove23(users: User[]): string[] {
    return users
        .filter(user => user.age > 23) //filtra usuários com idade maior que 23
        .map(user => user.name); //retorna o nome dos usuários
}

const result = getNameAbove23(users); //resultado da função
console.log(result);

//Usei o https://www.typescriptlang.org/play pra rodar e testar o código.
//Link: https://www.typescriptlang.org/play/?#code/C4TwDgpgBAqgzhATlAvFA3gKCjqBLAEwC4oA7AVwFsAjJAbm11IENKIS5hE9SBzB3FGa92ZKrUQMAvpkwBjAPalOUcgkRxUUANpRGOdPmJQAjABoyrUQCIAgi2sXhogEwBWKFLP6MRki4sWNhJrAAUIAkQFRyEREgBmAAZPb0FDQgTAqxCAWWZuZhjnfxdPTABdBkwAM3JSOWA8JSgRYAA5K1tqBQA3CBd4gAo1JDgSeCRtcoBKDi4eXimMH0QIYHJEUlV1OB9BADpqvAAbYCRh9VQAPm2kfecoG4Hpvdx9ymYwC6Rr28R9oIQabSWSKZTAKCrODkU5aVodNhdXr9IYjDTA+RKOAKY4QfbHBS8QZQmHAYFAA