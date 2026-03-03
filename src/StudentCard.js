import {useState} from 'react';

export default function StudentCard({item}){
//props is a general term 
    const [count, setCount] = useState(0);
    const updateCount =()=> setCount(count + 1);


    return <>
        <div style={{ backgroundColor: 'blue', 
                        color: 'white',
                        width: '200px', 
                        height: '200px' }}>
                            <p>Id: {item.id}</p>
                            <p>Name: {item.name}</p>
                            <p>Age: {item.age}</p>

                    <p> {count} </p>
                <button onClick={updateCount}>Add Count</button>    
        </div>
    </>
}