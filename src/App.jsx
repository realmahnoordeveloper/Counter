// import Counter from "./Components/Counter";
// import CounterButtons from "./Components/CounterButtons";
// import Reset from "./Components/Reset";
// import Title from "./Components/Title";

// export default function App(){
//   return(
// <>
// <main>

//   <div className="card">
//     <Title/>
//     <Counter/>
//     <Reset/>
//     <CounterButtons/>
//     </div>
// </main>

// </>
//   );
// }






// import { useState } from "react"
// import Counter from "./Components/Counter"
// import Reset from "./Components/Reset"
// import CounterButtons from "./Components/CounterButton"



// export default function App(){
// const [count, setcount]= useState(0)

//   return(
// <>
// <main >
  





//   <div className="card" >
//     <Title />
//     <Counter count={count} />
//     <Reset setCount={setcount}/>
//     <CounterButtons count={count} setcount={setcount}/>
    
//   </div>



// </main>
// </>

//   )
// }

// import Title from "./Component/Title";
// import Counter from "./Component/Counter"
// import Reset from "./Component/Reset"
// import CounterButtons from "./Component/CounterButtons"
import { useState } from "react";
import Title from "./Component/Title";
import Counter from "./Component/Counter";
import Reset from "./Component/Reset";
import CounterButton from "./Component/CounterButton";
// import CounterButton from "./Component/CounterButton";



export default function App(){
const [count, setcount]= useState(0)

  return(
<>
<main >
  





  <div className="card" >
    <Title />
    <Counter count={count} />
    <Reset setCount={setcount}/>
    <CounterButton count={count} setcount={setcount}/>
    
  </div>



</main>
</>

  );
}