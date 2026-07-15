
function handleClick(){
    console.log("hello!");
}

function handleMouseOver(){
    console.log("bye!");
}
export default function Button(){
    return(
        <div>
            <button onClick={handleClick}>click me!</button>
            <p onMouseOver={handleMouseOver}>
           Lore irhehehg iege ehgehg eeier0e  f0 we9  tee9g 93t h9twrje jer kjh jehkerheeur  uihfh eif 98rhgehi uheiiehgh ee
           </p>
        </div>
    )
}