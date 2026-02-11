import Mood from "./Mood";
import { useState } from "react";

function Moods() {
  
  const moods = ["Happy", "Sad", "Angry", "Neutral"];
  const emojis = { Happy: "😁", Sad: "😢", Angry: "😡", "Neutral" :  '😐'};
  
  const [current, setCurrent] = useState("Neutral");
  const [counts, setCounts] = useState({"Happy" : 0, "Sad" : 0, "Angry" : 0, "Neutral" : 1})
  
  function handleRandom(){
    const random = Math.floor(Math.random() * moods.length);
    const moodStr = moods[random];
    setCurrent(moodStr);
    setCounts(()=>{return {...counts, [moodStr] : counts[moodStr] + 1}})
  }

  function handleReset(){
    setCurrent("Neutral");
    setCounts({"Happy" : 0, "Sad" : 0, "Angry" : 0, "Neutral" : 1})
  }
  
  return (
    <>
      <div>{`${emojis[current]} ${current}`}</div>
      {moods.map((name) => {
        return <Mood emoji={emojis[name]} btnName={name} setCurrent={setCurrent} counts={counts} setCounts={setCounts}/>;
      })}
      <div>
        <button onClick={handleRandom}>Choose rendom</button>
      </div>
       <div>
        <button onClick={handleReset}>Reset</button>
      </div>
    </>
  );
}

export default Moods;
