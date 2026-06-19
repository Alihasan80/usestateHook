// import { useState } from "react"

import { use } from "react";
import { useState } from "react";

// import { useState } from "react";
// --------------------------
// function Parent(){
// let [count,setCount]=useState(0)

// return(<>

// <button onClick={()=>setCount(count+1)}> Add</button>
// {`count:${count}`}

// </>)
// }

// export default Parent

//todo--------toggle ho
// function Parent(){
// let [toggle,setToggle]=useState(true)
// function handleClick(){
// setToggle(!toggle)
// console.log(toggle)
// }
// return(<>
// <button onClick={handleClick}>
//    </button>
//     {/* <p>{toggle?"on":"off"}</p> */}

// </>)

// }
// export default Parent

// todo-----button wla km toggle
//
// function Etc() {
//    const [data,setData]=useState(false)
//   function handleClick() {
//    setData(!data)

//   }
//   return (
//     <>
//       <h1 style={{ display: data ? "block" : "none" }}>hassan</h1>
//           <button onClick={handleClick}>Click Me!</button>
//     </>
//   );
// }
// export default Etc
// -----------------------------------
// function AlertButton({ message, children }) {
//   return (
//     <button onClick={() => alert(message)}>
//       {children}
//     </button>
//   );
// }

//  function Toolbar() {
//   return (
//     <div>
//       <AlertButton message="Playing!"  children="Play video"/>

//       <AlertButton message="Uploading!"children="Upload image"/>
//     </div>
//   );
// }
// export default Toolbar
// --------------------------------
// function Message(etc){
// return(<>
// {`${etc}`}
// </>)

// }
// function Toolbar(){
// return(<>
// <Message msg="hassan"/>
// </>)

// }
// export default Toolbar
// ---------------------------------
// function PlayMovie({message}){
// function handleClick(){
// alert(message)
// }
// return<>
// <button onClick={handleClick}>Click me !
//   </button></>
// }

// function Toolbar(){

// return(<>
// <PlayMovie  message="ggg"/>

// </>)

// }

// export default Toolbar
// -----------------------------------

// function Button({ onClick, children }) {
//   console.log(children);

//   return (
//     <button onClick={onClick}>
//       {children}
//     </button>  );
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
// --------------------------
// hassan show | not
// function Display(){
//   let [show,setShow]=useState(false)
//   function handleClick(){
// setShow(!show)

// }
// return(<>
//   <p style={{display:show?"block":"none"}}> </p>
//   {/* {show ? <h1>hassan</h1>:""} */}
//   <button onClick={handleClick}> Show me password</button>
//   </>)
// }
// export default Display
// txt ka color change
// function ColorChange(){
//   let [show,setShow]=useState(true)

// function handleClick(){
// setShow(!show)
// }
// return(<>

// <p style={{ backgroundColor:show?"gray":"blue"}}>hassan</p>
// <button onClick={handleClick}>Pick Color</button>

// </>)

// }
// export default ColorChange
// ----------------------------------
// btn visiblity
// function Child(){
// let [input,setInput]=useState("")
// let [show,setShow]=useState(false)
// function handleChange(e){
//     setInput(e.target.value)
//     setShow(true)
//       console.log(" dhubya",input,"-->",show)

// }
//   return(<>
//     <input type="text" onChange={handleChange} />
//   <button style={{display:show?"block":"none"}}>Click me Now</button>

//   </>)
// }
// export default Child
// import { useState } from "react";

// let nextId = 0;

// export default function List() {
//   const [name, setName] = useState("");
//   const [artists, setArtists] = useState([]);

//   return (
//     <>
//       <h1>Inspiring sculptors:</h1>
//       <input value={name} onChange={(e) => setName(e.target.value)} />
//       <button
//         onClick={() => {
//           setArtists([...artists, { id: nextId++, name: name }]);
//         }}
//       >
//         Add
//       </button>
//       <ul>
//         {artists.map((artist) => (
//           <li key={artist.id}>{artist.name}</li>
//         ))}
//       </ul>
//     </>
//   );
// }

// import { useState } from "react";

// let initialArtists = [
//   { id: 0, name: "Marta Colvin Andrade" },
//   { id: 1, name: "Lamidi Olonade Fakeye" },
//   { id: 2, name: "Louise Nevelson" },
// ];

// export default function List() {
//   const [artists, setArtists] = useState(initialArtists);
//   console.log(artists);

//   return (
//     <>
//       <h1>Inspiring sculptors:</h1>
//       {/* <ul>
//         {artists.map((artist) => (
//           <li key={artist.id}>
//             {artist.name}{" "}
//             <button
//               onClick={() => {
//                 setArtists(artists.filter((a) => a.id !== artist.id));
//               }}
//             >
//               Delete
//             </button>
//           </li>
//         ))}
//       </ul> */}

//       <ul>
//         {artists.map((artist) => (
//           <li key={artist.id}>
//             {artist.name}{" "}
//             <button
//               onClick={() => {
//                 setArtists(artists.filter((a) => a.id !== artist.id));
//               }}
//             >
//               Delete
//             </button>
//           </li>
//         ))}
//       </ul>
//     </>
//   );
// }
// import { useState } from "react";
// -----------------------------------------------
// let initialList = [
//   { id: 0, name: "hassan", seen: true },
//   { id: 1, name: "Usman", seen: false },
// ];
// function BucketList() {
//   let [lists, setList] = useState(initialList);
//   function handleToggleMyList(artworkId,nextSeen ) {
//      setList(lists.map(artwork => {
//       if (artwork.id === artworkId) {
//         // Create a *new* object with changes
//         return { ...artwork, seen: nextSeen };
//       } else {
//         // No changes
//         return artwork;
//       }
//     }));
//   console.log(lists)

//   }
//     return (
//     <>
//       <h2>Art Bucket</h2>
//       <h3>My List of Art to see</h3>
// (      <b>{list}</b>
// )      <ListItem peoples={lists} toogle={handleToggleMyList} />
//     </>
//   );

//   }

//   // console.log(peoples,toogle)
//   function ListItem({ peoples, toogle }) {
//     // console.log(peoples,toogle)
//   return( <> 
//   <ul>
//       {peoples.map((people) => (
//         <li key={people.id}>
//          <label >
//           <input
//             type="checkbox"
//             checked={people.seen}
//             onChange  ={(e) => toogle(people.id,e.target.checked)}
//           />
//           {people.name}
//           </label>
//         </li>
//       ))}
//     </ul> </>);
//   }


// export default BucketList;
// ---------------------------------------
// // import { useState } from "react";
// let initialValue = [
//   { id: 0, title: "Milk", seen: false },
//   { id: 1, title: "Buger", seen: true },
//   { id: 2, title: "Biryani", seen: false },
// ];
// function ItemList(params) {
//   let [lists, setLists] = useState(initialValue);
//   let [input, setInput] = useState("");
//   function handleClick() {
//     setLists([...lists, {list.id:""}]);
//   }
//   console.log(lists);

//   function handleChange(params) {}
//   return (
//     <>
//       <input type="text" onChange={(e) => setInput(e.target.value)} /> {""}
//       <button onClick={handleClick}>ADD</button>
//       <ul>
//         {lists.map((list) => (
//           <li key={list.id}>
//             <input
//               type="checkbox"
//               checked={list.seen}
//               onChange={handleChange}
//             />
//             {list.title}
//           </li>
//         ))}
//       </ul>
//     </>
//   );
// }

// export default ItemList;
// import { useState } from "react";
// import { useState } from 'react';
// import AddTodo from './AddTodo.js';
// import TaskList from './TaskList.js';

// let nextId = 3;
// const initialTodos = [
//   { id: 0, title: 'Buy milk', done: true },
//   { id: 1, title: 'Eat tacos', done: false },
//   { id: 2, title: 'Brew tea', done: false },
// ];

// export default function TaskApp() {
//   const [todos, setTodos] = useState(
//     initialTodos
//   );

//   function handleAddTodo(title) {
//     setTodos([
//       ...todos,
//       {
//         id: nextId++,
//         title: title,
//         done: false
//       }
//     ]);
//   }

//   function handleChangeTodo(nextTodo) {
//     setTodos(todos.map(t => {
//       if (t.id === nextTodo.id) {
//         return nextTodo;
//       } else {
//         return t;
//       }
//     }));
//   }

//   function handleDeleteTodo(todoId) {
//     setTodos(
//       todos.filter(t => t.id !== todoId)
//     );
//   }

//   return (
//     <>
//       <AddTodo
//         onAddTodo={handleAddTodo}
//       />
//       <TaskList
//         todos={todos}
//         onChangeTodo={handleChangeTodo}
//         onDeleteTodo={handleDeleteTodo}
//       />
//     </>
//   );
// }
// import { useState } from 'react';
import { foods, filterItems } from "./data.jsx";
export default function FilterableList() {
  const [query, setQuery] = useState("");
    const results = filterItems(foods, query);

  function handleChange(e) {
    setQuery(e.target.value)
    
  }
  
  return (
    <>
      <SearchBar onSearch={handleChange} queryInput={query}/>
      <hr />
      <List items={results} />
    </>
  );
}

function SearchBar({onSearch,queryInput}) {8
  return (
    <label>
      Search: <input  value={queryInput}  onChange={onSearch} />
    </label>
  );
}

function List({ items }) {
  return (
    <table>
      <tbody>
        {items.map((food) => (
          <tr key={food.id}>
            <td>{food.name}</td>
            <td>{food.description}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
