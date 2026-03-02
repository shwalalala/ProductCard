export default function StudentCard({item}){
//props is a general term 

    return <>
        <div style={{ backgroundColor: 'blue', 
                        color: 'white',
                        width: '200px', 
                        height: '200px' }}>
                            <p>Id: {item.id}</p>
                            <p>Name: {item.name}</p>
                            <p>Age: {item.age}</p>
                        </div>
    </>
}