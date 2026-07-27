// //Promises
// A promise is an object that represent the eventual completion or failure of anasynchronous operation

//                             promise
//                                /
//             --------------------------------------
//             |                                    |
//         pending                              settled
//                                                 |
//                                     ------------------------------------
//                                     |                                  |
//                                 Fulfilled                          Rejected
// Pending->the operation is still pending.
// Fulfilled-> the operation is completed successfully
// Rejected-> the operation failed.


// const promise = new Promise((resolve,reject)=>{
// let success = false;
// if(success){
//     resolve("promise is complted")
// }else{
//     reject("promise is not completed")
// }
// })
// // consumming promises
// promise
// .then((result) =>{
//     console.log("fullfilled",result)
// })
// .catch((error) =>{
//     console.log("rejected",error)

// }).finally(() =>{
//     console.log("all task is completed")
// })

// const orderfood = new Promise((resolve,reject) => 
// {
//     let success = true
//     if(success){
//         setTimeout(() =>{
//             resolve("pizza deliverd")
//         },300);
//     }else{
//         reject("pizza not delivered")
//     }
// });
// orderfood
// .then((message) => {
//     console.log(message)
// })
// .catch((reject)=>{
//     console.log("not allowed")
// })
// fetch("https://dummyjson.com/users")
// .then((response) => response.json())
// .then((data) =>{
//     console.log(data)
// })
// .catch((error) =>{
//     console.log(error)



// const getUsers = async()=>{
//     try{
//         const res =await fetch("https://dummyjson.com/users")
//         const data = await res.json()
//         console.log(data)
//     }catch (error) {
//         console.log("error occured during fetch dataa ",error)
//     }
// }
// get user()
// const getQuotes =async()=>{
//     try{
//         const res = await fetch("https://dummyjson.com/users")
//          const data = await res.json()
//         console.log(data)
//     }
//     catch(error){
//         console.log(error)
//     }
// }

let api =("https://dummyjson.com/users")
let container = document.getElementById("parent")
async function dataFetch(){
    try{
        let res = await fetch(api)
        let data = await res.json()
        console.log(data)
        data.products.forEach((item) => {
    let card = document.createElement("div");

    card.innerHTML = `
        <h2>${item.title}</h2>
        <p>Price: $${item.price}</p>
        <img src="${item.thumbnail}" width="150">
    `;

    container.appendChild(card);
});
        
    }catch (error) {
        console.log(error)
    }

}
dataFetch()