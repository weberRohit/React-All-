// import React from 'react'

// function App() {

//   // localStorage.setItem('user','Rohit');
//   // localStorage.setItem("Age",'19')
//   // const Data = localStorage.getItem('user');
//   // const Data1 = localStorage.getItem("Age")
//   // console.log(Data,Data1);

//   // localStorage.removeItem('Age');

//   // const user = {
//   //   userName: "Rohit",
//   //   age: "18",
//   //   city: "Daltonganj"
//   // }
  
//   // const data = localStorage.setItem('User',JSON.stringify(user));


//   // const User = JSON.parse(localStorage.getItem('User'));
//   // console.log(User);

//      localStorage.setItem("user","Rohit Raj");
//      localStorage.setItem("Age","19");

//      const userData = localStorage.getItem("user");
//     //  console.log(userData);

//     const details = {
//       userName:"Rohit",
//       city:"Daltonganj",
//       age:"19",
//     }

//     localStorage.setItem("Users",JSON.stringify(details));
//     const stringdata = localStorage.getItem("Users")
//     // console.log(typeof(JSON.parse(stringdata)));

//     localStorage.clear()

//     const arr = ['One',2,'Hard Coded Values',20];
    

//     localStorage.setItem("Arra",JSON.stringify(arr));
//     const afterStoring = JSON.parse (localStorage.getItem("Arra"));
//     console.log(typeof(afterStoring));

//   return (
//     <div>

//       <h1>App</h1>
//     </div>
//   )
// }

// export default App

import React from 'react'

function App() {
  localStorage.setItem('userName','Rohit Raj');
  localStorage.setItem("Age:-","15")

  const data = localStorage.getItem("Age:-");
  console.log(data);

  const userData = {
    name:"Jhon Doe",
    age:"25",
    salary:"800000",
    tax:"100000",
    active: true,
  }

  localStorage.setItem("userData",JSON.stringify(userData));
  const uD = localStorage.getItem("userData");
  console.log(uD);

    const details = {
      userName:"Rohit",
      city:"Daltonganj",
      age:"19",
    }

    localStorage.setItem("Users",JSON.stringify(details));
    const stringdata = localStorage.getItem("Users")
    console.log(typeof(JSON.parse(stringdata)));
  
  localStorage.clear()
  return (
    <div>
      <h5>Local Storage</h5>
    </div>
  )
}

export default App