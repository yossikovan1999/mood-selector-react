

function Mood({emoji, btnName, setCurrent, counts, setCounts}){
    
    function handleClick(){
        setCurrent(btnName);
        setCounts({...counts, [btnName] : counts[btnName] + 1})
    }
    

    return (
        <button onClick={handleClick} >
            {`${emoji} ${btnName} count : ${counts[btnName]}`}
        </button>
    )
}

export default Mood;