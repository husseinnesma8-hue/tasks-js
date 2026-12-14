////////////////// task1////////////
const name="mona";
let age=40;
let student=true
//  age=30;
console.log(name);
console.log(age);
console.log(student)
console.log(typeof name);
console.log(typeof age);
console.log(typeof student);
age=30;
console.log(age)
///////////////////// task2/////////////////
let x=2;
let y=4;
console.log(x+y);
console.log(x-y);
console.log(x*y);
// ///////////task3////////////////////////////
let number;
number=-2;
// number=0;
if(number>0){
    console.log("it is a positive number")
}else if(number<0){
    console.log("it is a negative number")
}else{
    console.log("it is a 0" )
}
// ///////////////task4///////////////////////
let studentDegree=50
// studentDegree=96
// studentDegree=40
if (studentDegree>90){
    console.log("you are excellent")
}else if(studentDegree>=50){
    console.log("you are passed")
}else{
    console.log("you are failed")
}
// ////////////////////task5///////////////////////////
for(let i=1;i<=5;i++){
    console.log(i)
}
/////////
/////////////// task6/////////////////
for(let i=1;i<=5;i++){
    let stars=""
    for(let j=1;j<=i;j++)
    {
        
          stars+="*"
        
    }
    console.log(stars)
}
// or
let stars=""
for(let i=0;i<3;i++){
    
     stars+="*"
    console.log(stars)

}

// ////////task7////
// ////////task7////////
function welcome(name){
    console.log(`hello ${name}`)
}
welcome("rahma")
welcome("yomna")


function welcome(name){
    return `hello ${name}`;
}
let finalResult=welcome("nour");
//   console.log(welcome("nour"));
console.log(finalResult);

// task8//////////////////////////
let foods=["pizza","salaad","burger"]
foods.push("chicken");
console.log(foods)
console.log(foods.length)
 foods.forEach(food=> {
    console.log(food)
    
});

// or
for(let i=0;i<foods.length;i++){
    console.log(foods[i])
}
// ////////////////////////task9//////
let array=[50,120,75,200,30];
let res=array.filter(element=>{
    return element<100
})
console.log(res);
// let res=array.filter(element=>element<100);
let newRes=res.map(element=>{
    return element+10
})
console.log(newRes);

// or
// let res=array.filter(element=>{
//     return element<100}).map(element=>{
//     return element+10
// })
// console.log(res)
// // or///
// let res=array.filter(element=>element<100).map(element=>element +10);
// console.log(res)
// ////////////task10////////////////////
let studentsName=["nour","rahma","mona"];
let resu=studentsName.forEach(studentName=>{
    console.log(`hello ${studentName}`)
    if(studentName==="mona"){
        console.log("hello my model mona")
    }
})