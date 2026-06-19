// todo------>for running Child
// import { useState } from "react";
import Practice from "./prac"


function Parent(){
return(<>


<Practice/>


</>)

}
export default Parent
// ----------------------------------------------------------
// function AlertButton({ message, children }) {
//   return (
//     <button onClick={() => alert(message)}>
//       {children}
//     </button>
//   );
// }

// export default function Toolbar() {
//   return (
//     <div>
//       <AlertButton message="Playing!"  children="Play video"/>

//       <AlertButton message="Uploading!"children="Upload image"/>
//     </div>
//   );
// }
// -----------------------------------------------------
// function Button({ onClick, children }) {
//   return (
//     <button onClick={onClick}>
//       {children}
//     </button>
//   );
// }

// function PlayButton({ movieName }) {
//   function handlePlayClick() {
//     alert(`Playing ${movieName}!`);
//   }

//   return (
//     <Button onClick={handlePlayClick}>
//       Play "{movieName}"
//     </Button>
//   );
// }

// function UploadButton() {
//   return (
//     <Button onClick={() => alert('Uploading!')}>
//       Upload Image
//     </Button>
//   );
// }

// export default function Toolbar() {
//   return (
//     <div>
//       <PlayButton movieName="Kiki's Delivery Service" />
//       <UploadButton />
//     </div>
//   );
// }
// -----------------------------------------------------------------
//
// import {Child} from "./Child";
// function App() {
//   function helloFunction() {
//     console.log("Hello World");
//   }
//   return (
//     <>
//       <h1>Parent Component</h1>

//       {/* SEND FUNCTION TO CHILD */}
//       <Child showMessage={helloFunction} />

//       {/* CALL CHILD FUNCTION WHEN CLICK */}
//       <button onClick={helloFunction}>Click Me</button>
//     </>
//   );
// }
// export default App;
// -----------------------------------------
// import { Child } from "./Child";
// function App() {
//   const [data, setData] = useState(false);
//   function helloFunction() {
//     setData(!data);
//     console.log(data);
//   }

//   return (
//     <>
//       {data ? <h1>heading</h1> : ""}

//       <button onClick={helloFunction}>Click Me</button>
//     </>
//   );
// }

// export default App;

// ------------------------------------
// todo--------counter---------------------->
// sama there variable console ma hojta pr screen pr ni
// function App() {
//   var [count, setCount] = useState(0);
//   function handleClick() {
//     setCount(count++);
//     console.log(count);
//   }

//   return (
//     <>
//       <h1>{count}</h1>
//       <button disabled={count==10} onClick={handleClick}>Count</button>
//     </>
//   );
// }
// export default App;
// todo-----input show in child----------->
// import Child from "./Child";
// function App(){
// const [data,setInput]=useState("")
// function handleChange(e){
//  setInput(e.target.value)

// }
//    return (<>
//  <input type="text"   onChange={handleChange}/>
//     <Child click={data}/>

//  </>)
//   }
// export default App
// todo-----button that controls background color----->
// function App(){
//   const [value,setvalue]=useState(true)
//     function handleClick(){
//   setvalue(!value)

//   }
//    return(<>
//     <p  style={{backgroundColor:value?"gray":"blue"}}>hassan</p>
//    <button  onClick={handleClick}>click me</button>

// </>)
// }
// export default App
// todo-----btn ka txt bhi change ho+ txt ka color bhi----->

// export default function Parent() {
// let [btn,setBtn]=useState(true)

// function handleClick(){
// setBtn(!btn)
// }
//   return (
//     <>
//       <button onClick={handleClick}>
//       {btn?"hassan":"click the btn"}
//       </button>
//       <p  style={{color:btn?"blue":"red"}}>
//        {btn?"Walk":"Stop"}
//       </p>
//     </>
//   );
// }


// todo-----data show in list(Add)----->
// import { useState  } from "react"
// function App(){
// const [items,setItems]=useState(["item1","item2"])
// const [input,setInput]=useState("")
// function handleInput(e){
// setInput(e.target.value)
// }
// function handleClick(){
// setItems([...items,` ${input}`])
// input=""

// }

// return(<>
// <input type="text" onChange={handleInput}/>
//     <button onClick={handleClick}>add</button>
//     <ul>
//        {items.map((item,index)=>(
//         <li key={index}>{item }</li>
//        ))}
//         </ul>
//     </>)
// }
// export default App
// todo-----buton hidde visible on condition----->

// function App(){
// const [input,setInput]=useState("")
//     function handleChange(e){
//    setInput(e.target.value)

// }
//     return(<>

//     <input type="text"  onChange={handleChange}/>
//   <button  style={{display:input==""?"none":"block"}}>click me !</button>

//     </>)
// }

// export default App
// ----------------------------------------------
// conditional rendering
// function Item({ name, isPacked }) {
//   return <li className="item">{name}</li>;
// }

// export default function PackingList() {
//   return (
//     <section>
//       <h1>Sally Ride's Packing List</h1>
//       <ul>
//         <Item isPacked={true}    name="Space suit"   />
//         <Item  isPacked={true}  name="Helmet with a golden leaf" />
//         <Item isPacked={false} name="Photo of Tam"/>
//       </ul>
//     </section>
//   );
// }
// is pr condition laga check kr ni h to show na krwa
// todo-----how / Hide Password----->
// function App() {
//   const [input, setInput] = useState(false);
//   const [btn, setBtn] = useState(true);
//   function handleInput(e) {
//     setInput(e.target.value);
//     console.log(input);

//   }

//   function handleShow(){
//     setBtn(false)
//   }
//    function handleHide(){
//     setBtn(true)
//   }

//   return (
//     <>
//       <input  type={btn ? "password" : "text"} onChange={handleInput}/>
//       <button onClick={handleHide}>Hide</button>
//       <button onClick={handleShow}>show</button>
//     </>
//   );
// }
// export default App;
// -----------------------------------

// todo-----label show on toggle----->
// function App(){
//     const [data,setData]=useState(true)
// function handleClick(){
// setData(!data)

// }
//     return(<>

//     {data? <label>start</label>:<label>stop</label>}

//     <button onClick={handleClick}>cleck me!</button>

//     </>)
// }

// export default App
// todo---------para textcolor chnge--------->
// function App() {
//     const[data,setData]=useState()
//   function handleRed(){

// setData(true)
//   }
//     function handleGreen(){

//    setData(false)
//   }

//     return (
//     <>
//       <p style={{color:data?"red":"green"}}>
//         Lorem ipsum dolor sit amet consectetur, adipisicing elit. Quos,
//         incidunt?
//       </p>
//       <button onClick={handleRed}>red</button>
//       <button onClick={handleGreen}>green</button>
//     </>
//   );
// }
// export default App;
// default text color will be black
// todo-----card show----->
// function App(){
// const arr=[
//     {id:1,name:"hassan",age:20},
//     {id:2,name:"naqi",age:20}
// ]
//     return(<>
//     {arr.map((value)=>(
//   <>
//     <p>Id:{value.id}</p>
//     <p>Name:{value.name}</p>
//     <p>Age:{value.age}</p>

// </>
// ))}
//     </>)
// }
// export default App
// todo-----user is input add pr click ----->
// flow matter krta h
// alg alg useState saho jta easily but ak state sa obj phla
// hi define krna prhta h
// function App() {
//   const [data, setData] = useState([]);
//   const [user, setUser] = useState({ name: "", age: "" });

// function handleUser(e) {
//       setUser({ ...user , [e.target.name]: e.target.value,
//    } )}

// // console.log(user)

//   function handleBtn(e) {
//       e.preventDefault();
//     setData([...data, user]);
//     setUser({name:"",age:""})
//   }
//   console.log(data);
//   return (
//     <>
//       <form action="">
//         <input
//         name="name"
//           type="text"
//           value={user.name}
//           onChange={handleUser}
//         />
//         <input type="text"
//         name="age"
//         value={user.age}
//         onChange={handleUser} />
//         <button onClick={handleBtn}>Add</button>
//       </form>

//       {data.map((value,index) => (
//         <>
//           {/* <p key={}>Id:{value.id}</p> */}
//           <p>Name:{value.name}</p>
//           <p>Age:{value.age}</p>
//         </>
//       ))}
//     </>
//   );
// }
// export default App;

// --------------------------------------------
// todo----- ⭐Question 11 — Form With Live Preview----->
// function App() {
// const [user,setUser]=useState({name:"",age:""})
// console.log(user);

// function handleInput(e){
// setUser({...user
// ,[e.target.name]:e.target.value
// })
// }
//   return (
//     <>
//       <form action="">
//         <input
//         type="text"
//         name="name"
//         value={user.name}
//         onChange={handleInput}
//          />
//         <input
//         type="text"
//         name="age"
//         value={user.age}
//         onChange={handleInput}
//          />
//         </form>
//       <p>Name{user.name}</p>
//       <p>Age{user.age}</p>
//     </>
//   );
// }
// export default App;
// todo----- ⭐ Question 12 — Form Reset Button---->
// Create a form with:
// 👉 username input
// 👉 password input
// 👉 submit button
// 👉 reset button
// -->
// Expected behavior:
// ✔ Submit logs both values
// ✔ Reset clears both input fields
// ✔ UI updates after clearing
// function App(){
// const [user,setUser]=useState([{name:"",email:""}])
// function handleInput(e){
// setUser([...user,{...user,
// [e.target.name]:e.target.value
// }])
// }
// console.log(user);

// return(<>
// <form action="">
// <input type="text" name="name" value={user.name}  onChange={handleInput} />
// <input type="text" name="email" value={user.email}  onChange={handleInput} />

// </form>
// {/* {user.map((value)=>(
// <>
// <p>Name:{value.name}</p>
// <p>Email:{value.email}</p>
// </>

// ))} */}
// </>)
// }
// export default App
// -------------------------------------
// function App(){
//  const [user,setUser]=useState(["hassan","huzaifa","alihassan"])
//   function handleClick(){
//   setUser(user.filter((elment,index)=>{
//   if(index!==2){
// //   console.log("hello")
//   }
//   }))

// }
// // user.push()
// console.log(user);
// return(<>
// <button onClick={handleClick}>add</button>
// </>
// )}
// export default App
// -------------------------------------
// import { useState } from "react";
// function App() {
//   const [numbers, setNumbers] = useState([2, 4, 6, 8]);
//   // Remove item function
//   const removeItem = (num) => {
//     console.log(n);
//     setNumbers(numbers.filter(n => {n !== num
//     console.log(n);

//     }))

//   };

//   return (
//     <div>
//       <h2>Remove Item Example</h2>

//       {numbers.map((num) => (
//         <div key={num} >

//           <span>{num}</span>
//           <button
//             onClick={() => removeItem(num)}
//             style={{ marginLeft: "10px" }}
//           >
//             Remove
//           </button>
//         </div>
//       ))}
//     </div>
//   );
// }

// export default App;
//todo-- remove item function

// ----------------------------------
// dynamic form
// import { useState } from "react";

// function Example1() {
//   const fields = ["name", "age"];
//   const [form, setForm] = useState({});

//   function handleChange(e) {
//     setForm({ ...form, [e.target.name]: e.target.value });
//   }

//   return (
//     <>
//       {fields.map((field) => (
//         <input
//           key={field}
//           name={field}
//           placeholder={field}
//           value={form[field] || ""}
//           onChange={handleChange}
//         />
//       ))}
//       <p>{JSON.stringify(form)}</p>
//     </>
//   );
// }

// export default Example1
