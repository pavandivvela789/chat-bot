import { use, useState } from "react"
import { sendMessage } from "./services/chatService";


function App() {
  const [userInput,setUserInput]=useState("");

  const [output,setOutput]=useState("");
  const [loading,setLoading]=useState(false)

  const handleSubmit=async()=>{
    const msg=userInput;
    setUserInput("");
    try{
      setLoading(true)
      const response=await sendMessage(msg);
      setOutput(response)
    }
    catch(error){
      console.error("API Error: ",error);
    }
    finally{
      setLoading(false)
    }
  }

  return(
    <div>
      <h1 className="heading">Model Using llama3.2:3b</h1>
      <input type="text" 
      placeholder="Ask llama"
      value={userInput}
      onChange={(e)=>setUserInput(e.target.value)}
      />

      <button onClick={handleSubmit} className="button" disabled={loading}>
        {loading?"Generating":"Submit"}
        </button>

      <div className="box">
        {loading?"Loading...":output}
      </div>
    </div>
    
  )
  
}

export default App
