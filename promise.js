// console.log('a');
// console.log('b');
// setTimeout(()=>{console.log('c')},2000);
// console.log('d');

//result is not there at this time when i get the result i will give it to you 
//js object

// const users=fetch("https://jsonplaceholder.typicode.com/users");
// console.log(users)

// users
// .then(apiResult=>{
//     console.log('end point promise is  fulill');
   
//     const originalData=apiResult.json()
//     console.log('apiResult.json() function is a promise-its initial state',originalData);
//     return originalData
// })
// .then(data =>{console.log(data)})

// .catch(error=>{
//     console.log("error in the promise - ",error)
// })
// .finally(()=>{
//     console.log("executing the block finally")
// })
// console.log('line number 21 post promise handling')
// promise will have 
// 1.pending
// 2.fulfill
// 3.rejected


//async-await
async function fetchUsers() {
    const users=await fetch("https://jsonplaceholder.typicode.com/users")
    // console.log("API Result: ",users)
    const data=await users.json()
    console.log('line',data)
    
}
fetchUsers()


// async function fetchUsers() {
  
//         const response = await fetch("https://jsonplaceholder.typicode.com/users");

//         // console.log("API Result:", response);

//         const data = await response.json();

//         console.log("API Data:", data);


// }

fetchUsers();