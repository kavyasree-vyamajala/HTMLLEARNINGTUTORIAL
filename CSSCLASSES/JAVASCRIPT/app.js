/*let time=19;
let msg="";
if(time<=12){
    msg="good mrng";
}
else if(time>12 && time<=17){
   msg="good noon";
}
else if(time>17 && time<=23){
    msg="good evng";
}
else{
    msg="good night";
}
console.log(msg);
let day=new Date().getDay();
//console.log(day);
let today="";
switch(day){
    case 0:
        today="sunday";
        break;
    case 1:
        today="monday";
        break;
    case 2:
        today="tuesday";
        break;
    case 3:
        today="wednesday";
        break;
    case 4:
        today="thursday";
        break;
    case 5:
        today="friday";
        break;
    case 6:
        today="saturday";
        break;
    default:
        today="enter correct one";
        break;                            
}
console.log(`Today is : ${today}`);
for(let i=0;i<=10;i++){
    console.log(i);
}
let res="";
for(let i=0;i<=10;i++){
    if(i<=9){
    res += `${i} , `;
    }else{
        res += `${i}`;
    }
}
console.log(res);
let res1="";
for(let i=20;i>=0;i-=2){
    if(i>0){
        res1 += `${i}  , `;
    }
    else{
        res1 += `${i}`; 
    }
}
console.log(res1);
let num=10;
res="";
for(let i=1;i<=num;i++){
    for(let j=1;j<=i;j++){
        res += `* `;
    }
    res += ` \n`;
}
console.log(res); 
let res="";
let i=0;
while(i<=10){
    if(i<=9){
        res+=`${i} ,`;
    }else{
        res+=`${i}`;
    }
    i++;
}
console.log(res);
res="";
i=20;
while(i>=0){
    if(i>0){
        res+=`${i} ,`;

    }else{
        res+=`${i}`;
    }
    i-=2;
}
console.log(res);
let res="";
let i=1;
while(i<=5){
    let j=1;
    while(j<=i){
        res+=`*`;
        j++;
    }
    res+=`\n`;
    i++;
}
console.log(res);

let res="";
/*let i=0;
do{
    res+=`${i},`;
    i++;
}
while(i<=10);
console.log(res);
let i=20;
do{
    res+=`${i} ,`;
    i-=2;
}
while(i>=0);
console.log(res);
let res="";
let i=1;
do{
    let j=1;
while(j<=i){
    res+=`*`;
    j++;
}
res+=`\n`;
i++;
}while(i<=10);
console.info(res);
let camera={
    brand:'canon',
    price:20000,
    color:'black',
    mfg:2026
};
console.log(camera);
console.log(camera.brand);
let prop='color';
console.log(camera[prop]);
let stud={
    name:'v.kavyasree',
    age:23,
    course:'MCA',
    address:{
        street:"vegur",
        state:"ap",
        pincode:524321
    }
};
console.log(stud.address.state);
console.log(stud);
stud.course="BSC";
console.log(stud);
delete stud.course;
console.log(stud);*/
//arrays
let num=[10,20,30];
console.log(num);
console.log(typeof num);
console.log(num[0]);
//let colors=["black","white","blue"];
//for(let i=0;i<=colors.length-1;i++){
    //console.log(colors[i]);
//}
//let res="";
/*for(let a in colors){
    res += `$colors[a] ,`;

}
    console.log(res);*/
/*for(let color of colors){
    res+= `${color}`;
}    
console.log(res);*/
  /*colors.forEach(function(color){
    res += `${color}`;
 });
 console.log(res);
 colors.forEach((color)=>
res+= `${color}`);
 console.log(res);
 let emp=[{
    id:1,
    name:"john",
    age:20,
    designation:"Manager",
    isActive:true
 },
 {
    id:2,
    name:"bush",
    age:21,
    designation:"HR",
    isActive:false
},
 {
    id:3,
    name:"grills",
    age:22,
    designation:"Developer",
    isActive:true
},
 {
    id:4,
    name:"george",
    age:23,
    designation:" Frontend-Developer",
    isActive:true
},
 {
    id:3,
    name:"lead",
    age:24,
    designation:"Tester",
    isActive:false
},
];
console.log(emp);
console.log(emp[0]);
console.log(emp[1].name);
for(let emp1 of emp){
    console.log(emp1);
}
let res="";
for(let emp2 of emp){
    res+=`${emp2.name}`;
}
console.log(res);
let jEmp=[];
for(let emp2 of emp){
    if(emp2.age<=22)
        jEmp.push(emp2);
}
console.log(jEmp);
let aEmp=[];
for(let emp2 of emp){
    if(emp2.isActive){
        aEmp.push(emp2);
    }
}
console.warn(aEmp);
function printNumbers(){
    let res="";
    for(let i=0;i<=20;i++){
        res+=`${i}`;
    }
    console.log(res);
}
printNumbers();
function printNumbers(startNum,endNum,inc){
    let res="";
    for(let i=startNum;i<=endNum;i+=inc){
        res+=`${i}`;
    }
    console.log(res);
}
printNumbers(100,1000,1);
function greet(){
    console.log("Good Evening");
}
greet();
let wish=function(name,age){
    let msg="Hello ${name} and you are ${age} yrs old";
};
wish("kavyasree.v 23");
let sum=function(a,b){
    let res=2*(a+b);
    return res;
};
let output=sum(200,90);
console.log(output);
let name=function(){
    console.info("Good Night");
};
name();

let tech=["html","css","javascript","bootstrap"];
console.log(tech);
//shift
tech.shift();
console.log(tech);
//unshift
tech.unshift("reactjs");
console.log(tech);
//push
tech.push("JAVA");
console.log(tech);
//pop
tech.pop();
console.log(tech);
//sort
tech.sort();
console.log(tech);
//reverse
tech.reverse();
console.log(tech);
//sort.reverse
tech.sort().reverse();
console.log(tech);
//splice(index)
tech.splice(1);
console.log(tech);
//splice(index,range)
tech.splice(1,1);
console.log(tech);
//splice(index,range,replace element)
tech.splice(1,1,"Styles");
console.log(tech);
//join
let s=tech.join("-");
console.log(s);
console.log(tech);
//split
let num1=[1,2,3,4,5];
let str=num1.join("-");
let t=str.split("-");
console.log(t);

let sqrt=Math.sqrt(64);
console.log(sqrt);
let pow=Math.pow(2,9);
console.log(pow);
let min=Math.min(2,37,9,0,7);
console.log(min);
let max=Math.max(23,45,677,90,900);
console.log(max);
let random=Math.random();
console.log(random);
let round=Math.round(Math.random()*10);
console.log(round);
//date functions
let date1=new Date();
console.log(date1);
//current date
let currentDate=new Date().toLocaleDateString();
console.log(currentDate);
//CURRENT TIME
let currentTime=new Date().toLocaleTimeString();
console.log(currentTime);
//how to access different country locale time
let options={TimeZone:'America/New_York'};
let usaDate=new Date().toLocaleDateString('en-US',options);
console.log(usaDate);
let usaTime=new Date().toLocaleTimeString("en-US",options);
console.log(usaTime);
//today
let today=new Date().getDay();
console.log(today);
//month
let month=new Date().getMonth();
console.log(month);
//year
let year=new Date().getFullYear();
console.log(year);
//custom date
let c_date=new Date().getDate();
let c_month=new Date().getMonth();
let c_year=new Date().getFullYear();
console.log(`${c_date}-${c_month}-${c_year}`);*/
//all coding questions
//1.finding the leteer count in astring
/*let s="kavyasree";
let finding=(str)=>{
  let count=0;
  for(let i=0;i<=str.length-1;i++){
   let char=str.charAt(i);
   if(char=='e'|| char=='E'){
    count++;
   }
  }
  return count;
}
console.log(`The string is: ${finding(s)}`); 
//2.find the revese string 
let revString=(str)=>{
    let temp="";
    for(let i=str.length-1;i>=0;i--){
        let char=str.charAt(i);
        temp+=char;
    }
    return temp;
}
console.log(`${s}=>${revString(s)}`);
//3.palindrme or not
let isPalindrome=(str)=>{
    if(str==revString(str)){
        return true;
    }else{
        return false;
    }
};
console.log(`${s} isPalindrome? ${isPalindrome(s)}`);
//4.Triangle One
//G
//Go
//GOO
//GOOD
let trione=(str)=>{
    let temp1="";
    for(let i=0;i<str.length;i++){
        temp1+=`${str.substr(0,i)}\n`;

    }
    return temp1;

}
;
console.log(trione(s));
//5.Triangle Two
//Good
// ood
//  od
//   d
let addSpace=(t)=>{
    let space="";
    for(let i=1;i<t;i++){
        space+=" ";
    }
    return space;
};
let tritwo=(str)=>{
    let temp2="";
    for(let i=0;i<=str.length-1;i++){
        temp2+=`${addSpace(i)}${str.substr(i)}\n`;
    }
    return temp2;
}
console.log(tritwo(s));
//6.Triangle Three
//GOOD
//GOO
//GO
//G
let trithree=(str)=>{
    let temp3="";
    for(let i=str.length;i>=1;i--){
        temp3+=`${str.substr(0,i)}\n`;
}
return temp3;
};
console.log(trithree(s));
//7.Triangle Four
//   D
//  OD
// OOD
//GOOD
let trifour=(str)=>{
    let temp4="";
    for(let i=str.length-1;i>=0;i--){
        temp4+=`${addSpace(i)}${str.substr(i)}\n`;

    }
    return temp4;
};
console.log(trifour(s));

//DOM MANIPULATION
//EVENT HANDLING
let printWishMessage = (message, color) => {
    let h1Tag = document.querySelector('#msg-1');
    h1Tag.innerText = message;
    h1Tag.style.backgroundColor = color;
    h1Tag.style.padding = '15px';
};
//console.log(document);
//EVENT LISTENERS
let eventListeners=document.querySelector("#gm-1");
eventListeners.addEventListener('click',function(){
printWishMessage('Good Morning','Violet');
});
let eventListenersOne=document.querySelector('#ga-1');
eventListenersOne.addEventListener('click',function(){
printWishMessage('Good Afternoon','deeppink');
});
let eventListenersTwo=document.querySelector('#ge-1');
eventListenersTwo.addEventListener('click',function(){
    printWishMessage('Good Evening','orange');
});
let eventListenersThree=document.querySelector('#gn-1');
eventListenersThree.addEventListener('click',function(){
    printWishMessage('Good Night','Blue');
});
 document.getElementById("myInput").addEventListener("keyup",function(){
              let text=document.getElementById("myInput").value;
              document.getElementById("result").innerHTML=text;
        });*/

let formatNum = (number) => {
    let result = new Intl.NumberFormat('en-IN').format(number);
    return result;
}

let rangeEl = document.querySelector("#range");
let amtEl = document.querySelector("#amount");

// page load ayyaka default value show cheyyadaniki
amtEl.innerText = formatNum(rangeEl.value);

rangeEl.addEventListener("input", function () {
    let selectedAmt = rangeEl.value;
    amtEl.innerText = formatNum(selectedAmt);
});