import { useEffect, useState } from "react"
import type { ListProps } from "../App";

type Props = { 
    getList : ListProps;
}

function List({ getList } : Props) {

  const [items, setItems] = useState<number[]>([]);

  useEffect(() => {
      setItems(getList())
      console.log('I rendered List')
  },[getList])
  
  return (
    <div>
        { items.map((val) => (
            <ul>
              <li>{val}</li>
            </ul>
        ))}
    </div>
  )
}

export default List