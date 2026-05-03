// // 1 This code  is obejct is convert into a array


// const objectvalue = { name: "ajay", age: 26, city: 'indore' }
// let entries = Object.entries(objectvalue)
// let keys = Object.keys(objectvalue)
// let values = Object.values(objectvalue)
// let setarray = []
// console.log(entries)
// console.log(keys)
// console.log(values)

// for (let i = 0; i < keys.length; i++) {
//     setarray.push(objectvalue[keys[i]])

// }

// console.log(keys, setarray)


// // 2 Reveres string value. ////

// const str = "ajayyadav"
// let reverse = ""
// for (let i = str.length - 1; i >= 0; i--) {
//     reverse += str[i]

// }
// console.log(reverse)


// // 3 var let and const deffrenc 
// var a = 5
// var a = 6
// a = 7
// console.log(a)


// //  let
// let b = 8
// b = 9
// console.log(b)

// //   const 

// const c = 10
// console.log(c)


// // 4 Advance question let var and cons  

// // for(let i =0 ;i<=3; i++){
// // //    console.log("output>",i)
// //    setTimeout(() => console.log(i), 1000);

// // }


// global.a = 555;
// console.log(global.a); // 10

// // const getdata = require("./server")
// // let data= getdata
// //   {const daat = data.map((item)=>item.name)
// //     console.log(daat);

// //   }


// // 5 largest number. array  this question is bold technology question 
// const largestnumber = [2, 3, 4, 6, 7, 9, 34]


// let max = largestnumber.length
// console.log(max)
// for (let i = 0; i < largestnumber.length; i++) {
//     max = largestnumber[i]

// }

// console.log(max)

// console.log(false == 0)
// console.log(false === 0)
// console.log(false == "0")
// console.log(false === "0")
// console.log(3 && 34)
// console.log(5 && 4 && 34)
// console.log(2 + "3")
// console.log(4 + "4" + 4)
// console.log(true == 0);
// console.log(true === '0');



// //   for (let index = 0; index < array.length; index++) {
// //     const element = array[index];

// //   }

// // 6 This question name is call stach event loop browser chrome stack

// for (var i = 0; i < 3; i++) {
//     setTimeout(function () {

//         console.log(i)
//     }
//         , 0)
// }

// // 7 Find the second highes number 

// const secondhighestvalue = [1, 2, 3, 4, 6, 8]
// let first = -Infinity
// let second = -Infinity
// for (let i = 0; i < secondhighestvalue.length; i++) {
//     const num = secondhighestvalue[i]
//     if (num > first) {
//         second = first
//         first = num

//     } else if (num > second && num < first) {
//         second = num

//     }
// }
// console.log("second Highest number", second)

// // 8 First highest number in arrar

// const firsthiest = [1, 2, 3, 4, 6, 8]
// let maxdatafindinarray = firsthiest[0]

// for (let i = 0; i < firsthiest.length; i++) {
//     maxdatafindinarray = firsthiest[i]
// }
// console.log("this number is fisrt highest number", maxdatafindinarray)

// //  9 sort array  ascending order 
// const ascendindarray = [2, 4, 4, 2, 4, 2, 4, 4]
// ascendindarray.sort((a, b) => a - b)
// console.log("This array name is ascendingarray", ascendindarray)

// //  10 decending Array 

// const descendingarray = [1, 2, 3, 4, 5, 6, 7, 8]
// let descendingvalue = descendingarray.toSorted((a, b) => b - a)
// console.log("this arry is descending order", descendingvalue)


// // 11 remove dublicate vlaue 
// const removedublicate = [1, 1, 2, 3, 4, 4]
// let find = [...new Set(removedublicate)]
// console.log("this value is dublicate", find)

// //  find dublicate value
// let remove = removedublicate.filter((item, index) => removedublicate.indexOf(item) !== index)
// console.log(remove)



// // 12 Promise return array
// async function test() {
//     console.log("start")
//     const promise1 = new Promise((resolve) => {
//         setTimeout(() => {
//             console.log("1")
//             resolve("value1")
//         }, 1000)

//     })

//     const promise2 = new Promise((resolve) => {
//         setTimeout(() => {
//             console.log("2")
//             resolve("value2")

//         }, 500)
//   })

//   const result =  await Promise.all([promise1,promise2])
//   console.log("reslt",result)
//   console.log("end")



// }
// test()
// console.log("outside")

// // start
// // outside
// // 2
// // 1
// // reslt value1 value2
// // end

// 13 what is this output and this  concitinate value in javascript use true and "false" + 
//  console.log(5+true+"false"+true+5)


//  14 i have array find out how many time are repeated value in array dublicate value count 
// const countdublicate = [1,1,2,2,3,4,4,5,6]
// const obj = {}
// for(let i = 0 ; i<countdublicate.length; i++){
//     const num = countdublicate[i]
//     if (obj[num]) {
//         obj[num]++
//     } else {
//         obj[num]=1
//     }
// }

// console.log(obj)


// 15 Use for in loop in object key value convert into a array value.
// const obejctvalue = {name:"ajayyadav", age:30}
// let array = []
// for(let key in obejctvalue){
//     const num = [key,obejctvalue[key]]
//     array.push(num)
// }
// console.log(array)

// 16 Question is first lowest and second lowest number 

// const data = [1,2,3,4,8]
// let first  = Infinity
// let second = Infinity

// for(let i=0; i<data.length;i++){
//     const num =data[i]
//     if(num<first){
//         second = first
//         first=num
//     }else if(num<second && num !==first){
//         second =num
//     }
// }
// console.log(first)
// console.log(second)


//  17 In the array forEach and map deffence 
// const foreach = ["Ajay", "yadav", "Rahul"]


// // function print(n){
// //     console.log(n)
// // }
// // print("hello")

//   const returnvalue =foreach.forEach(item=> (item+" yadav"))
// console.log(returnvalue)

//   const mapp = ["map"]
   
//   const mapreturnarray =  mapp.map(item => (item))
//   console.log(mapreturnarray)

// 18  i have a for loop remove the element int the arry  && Breack the for loop 

// for(let i =0; i<=10; i++){
//    if(i==5){
//    continue
//    }else{
//     console.log(i)
//    }
// }

// for(let i =0; i<=10; i++){
//     if(i==5){
//         break
//     }else{
//         console.log(i)
//     }
// }
// for(let i=0; i<=4; i++){
//     console.log(i)
// }
// for(let i =10; i>=0; i--){
//     console.log(i)
// }

// const arr = [1,2,3,4,5]
//  for(let i=0; i<arr.length;i++){
//          console.log(arr[i])

//  }
//  let name = "Ajayyyyy";
//  let data ={}
// for (let i = 0; i < name.length; i++) {
//   const num =(name[i]);
//   if(data[num]){
//      data[num]++
//   }else{
//     data[num]=1
//   }
// }
// console.log(data)

// 19 Find the value vowel and consonent 

// let str ='Hello World'
// str =str.toLowerCase()
//  let vowele =0;
//  let consonent = 0;
//  for(let i=0;i<str.length;i++){
//      const ch = str[i]
//       if(ch>'a' && ch<'z'){
//         if('aeiou'.includes(ch)){
//             vowele++
//         }else{
//             consonent++
//         }
//       }
//     }
// console.log("vowel",vowele)
// console.log("consonent",consonent)



// 20 Find the uniqe number in the array

// let unicnumber = arr => new Set(arr).size
// console.log(unicnumber([1,2,3,3]))

// let uninumber = (arr)=>{
//     let object ={}
//     for(let item of arr){
//        object[item] =(object[item]||0)+1
//     }
//     return Object.keys(object).length
// }

// let number = uninumber([1,2,2,3,3])
// console.log(number)

// 21 find the how manay elements are there and even and odd
// function evenOdd(data){
//     let even = 0;
//     let odd = 0;
//     const array =[[]]
//      for(let i =0; i<data.length; i++){
//         if(data[i]%2==0){
//             even++
//            array.push(data[i])
//         }else{
//             odd++
//             array[0].push(data[i])
//         }
//      }
//      console.log(array)
// }

// const response = evenOdd([1,2,3,4,5,4,2]);

// 22. array all methord


// 23 fibonacco series
// function fibonacci(data){
//    let arr = [] 
// let a =0
// let b = 1

//     for(let i=0; i<data; i++ ){
//            arr.push(a)
//           let next = a+b
//            a=b;
//            b=next
//     }
//     return arr
// }

// console.log(fibonacci(10))
// 24 find the output this question
// console.log(0.1+0.2==0.3)
// console.log(0.9==0.4+0.5)

// 25. this question is Event bubbling and capturing this question ./index.html
// 26 Remove the Element in the array for the spcific position 
// const data = [1,2,3,4,45,5,6]
// let position =3
// for (let i = position; i <data.length-1; i++) {
//         data[i]=data[i+1]
//     }
//     data.length =data.length-1
//     console.log(data)

    // function removeposition(data,position){
    //     for(let i=position; i<data.length-1; i++){
    //         data[i]= data[i+1]
    //     }
    //     data.length =data.length-1

    //     return data
    // } 
    // console.log(removeposition([1,2,3,4,45,5,6],3))
    
    // 27 add element in array

    // let data= [1,2,3,4,4,45,5]
    // let newadd = 34;
    // let position =3
    // for(let i=data.length-1; i>=0; i--){
    //     if(i>=position){
    //         data[i+1]=data[i]
    //         if(i==position){
    //             data[i]=newadd
    //         }
    //     }
    // }
    // console.log(data)

    // 28 what is closer function how it is work
//     function init(){
//     const name ="Ajay"
//     function inner(){
//         console.log("inner",name)
        
//     }
//     return inner
// }

//      const myfunction = init()
//      myfunction()
   
//     function data(){
//        console.log("Ajay yadav")
//     }
//      return data
     
//      const fun = data()
//      fun() 

//29  Write the Question Palindrome number
// function ispalindrome(num){
//     let originalnum = num
//     let reverse = 0
//     while(num>0){
//         let lastdigit = num%10
//         reverse = reverse*10 + lastdigit
//         num = Math.floor(num/10)
//     }
//     return originalnum === reverse
// }
// console.log(ispalindrome(12321))  
// function isPakindronmstr(str){
//   let orignial = str
//    let reverse =""
//     for(let i =str.length-1; i>=0;i--){
//          reverse+=str[i]
//     }
//      return orignial===reverse
// }
// console.log(isPakindronmstr("maam"))

// 30 What is defference between for in and for of loop
// let Demo ="Ajayyadav"
// let Demo1 = ""
//  for(let x of Demo){
//       Demo1 +=x+" "
//       console.log(Demo1)
//  }
//  console.log(Demo1)
// let data =["Ajay","yadav","Rahul","shantanu"]
// let array =""
// for(let x in data){
//       array+=data[x]+" "
// }
// console.log(array)