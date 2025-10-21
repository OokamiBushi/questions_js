let sum = 0;
let question_one = prompt('Правда ли что 3 > 2 ?: \nВариант №1: Да\nВариант №2: Нет ');
while (question_one !== "да" && question_one !== "нет") {
    alert("Введите ответ заново")
    question_one = prompt('Правда ли что 3 > 2 ?: \nВариант №1: Да\nВариант №2: Нет ');
}
if(question_one === "да"){
    console.log("+10 баллов")
    sum += 10;
}
else{
    console.log("+0 баллов")
}
let question_two = prompt('Правда ли что 5 = |-5| ?: \nВариант №1: Да\nВариант №2: Нет ');
while (question_two !== "да" && question_two !== "нет") {
    alert("Введите ответ заново")
    question_two = prompt('Правда ли что 5 = |-5| ?: \nВариант №1: Да\nВариант №2: Нет ');
}
if(question_two === "да"){
    console.log("+10 баллов")
    sum += 10;
}
else{
    console.log("+0 баллов")
}
let question_three = prompt('Правда ли что 0 < -1 ?: \nВариант №1: Да\nВариант №2: Нет ');
while (question_three !== "да" && question_three !== "нет") {
    alert("Введите ответ заново")
    question_three = prompt('Правда ли что 0 < -1 ?: \nВариант №1: Да\nВариант №2: Нет ');
}
if(question_three === "нет"){
    console.log("+10 баллов")
    sum += 10;
}
else{
    console.log("+0 баллов")
}
alert(`Общий результат: ${sum}`);