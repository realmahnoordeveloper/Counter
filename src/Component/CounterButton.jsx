// import { MinusIcon, PlusIcon } from "@radix-ui/react-icons";

// export default function CounterButtons(){
//     return(
// <div className="button-container">
//     <button className="count-btn">
//         <MinusIcon className="count-btn-icon"/>
//     </button>
//     <button className="count-btn">
//         <PlusIcon className="count-btn-icon"/>
//      </button>
// </div>
        
//     );
// }





// import { MinusIcon, PlusIcon } from "@radix-ui/react-icons";

// export default function CounterButtons({ setCount, count }) {
//   return (
//     <>
//       <div className="button-container">
//         <button className="count-btn" onClick={() => { if(count>0){setCount(count - 1)}}}>
//           {/* <MinusIcon className="count-btn-icon" /> */}
//         </button>
//         <button className="count-btn" onClick={() =>{ if(count<5){ setCount(count + 1)}}}>
//           {/* <PlusIcon className="count-btn-icon" /> */}
//         </button>
//       </div>
//     </>
//   );
// }



// import { MinusIcon, PlusIcon } from "@radix-ui/react-icons";

// export default function CounterButtons({setcount, count}){
//     return(
//         <>
//         <div className="button-container">
//       <button className="count-btn" onClick={()=> { if(count > 0) setcount(count-1) }}>
//         <MinusIcon className="count-btn-icon"></MinusIcon></button>
//       <button className="count-btn" onClick={()=> { if(count < 5) setcount(count + 1) }}>
//         <PlusIcon className="count-btn-icon"></PlusIcon>
//       </button>
//     </div>
//         </>
//     );
// }

import { MinusIcon, PlusIcon } from "@radix-ui/react-icons";

export default function CounterButton({setcount, count}){
    return(
        <>
        <div className="button-container">
      <button className="count-btn" onClick={()=> { if(count > 0) setcount(count-1) }}>
        <MinusIcon className="count-btn-icon"></MinusIcon></button>
      <button className="count-btn" onClick={()=> { if(count < 5) setcount(count + 1) }}>
        <PlusIcon className="count-btn-icon"></PlusIcon>
      </button>
    </div>
        </>
    )
}