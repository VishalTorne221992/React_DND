import { useCallback , useState } from 'react'
import './App.css'
import List from "./Components/List";

export type ListProps = () => number[];

function App() {

  const [number, setNumber] = useState(0);
  const [dark, setDark] = useState(false)

  const getList : ListProps = useCallback(() => {
     return [number + 1, number + 2, number + 3]
  },[number])

  return (
    <>
      <div style={{ backgroundColor: `${dark ? "#000" : "#fff"}`, width:'100vw', height: '100vh'}}>
          <input type="text" 
          name="num" 
          id="num" 
          value={number || 0}
          onChange={(e) => {e.target.value === "" ? setNumber(0) : setNumber(parseInt(e.target.value))}}
          />
          <button 
               onClick={() => setDark(prev => !prev)}>
                  set Theme
               </button>
         <List getList={getList}/>
      </div>
    </>
  )
}

export default App
