import { useState } from "react";
import StudentCard from "./StudentCard";

export default function MoreApp(){
    const [student, setStudent] = useState("Sheena");

    const [studentList, setStudentList] = useState([ //creates an array of students
        "Sheena", "John", "Doe" 
    ]);
    
    const printStudentList = studentList.map(stud => <p>{stud}</p>);
    //this variable is a function that maps through the studentList array and returns a paragraph element for each student in the list.
    //map executes a code for each item in your array and returns a new array with the results. In this case, it creates a paragraph element for each student in the list.

    //final code
    const [studentList2, setStudentList2] =useState([
        {id: 0, name: "Sheena", age: 20}, //one structure enclosed in one curly braces, and the whole array is enclosed in square brackets.
        {id: 1, name: "John", age: 21},
        {id: 2, name: "Doe", age: 22}

    ])

    const[studentCount, setStudentCount] = useState(3);

    const studentPrintList2 = studentList2.map(item =>
        <>
            <p>ID: {item.id}</p>
            <p>Name: {item.name}</p>
            <p>Age: {item.age}</p>

        </>);

//final code
    const printStudentCard = studentList2.map( student => 
        <StudentCard item={student} />
    )

    const [newStudent, setNewStudent] = useState({
        id: studentCount, name: item.name, age: 18
    })

    const addToList = () => {
        setStudentList2([...studentList2, newStudent]);
        setStudentCount(studentCount + 1);
    }
    // ... means a copy of the student list

    const [sName, setSName] = useState("");
    const [sAge, setSAge] = useState("");

    const updateStudent =() => setNewStudent({id: studentCount, name:sName, age:sAge})
    return <>
        {/* {student}
        <button onClick={() => setStudent("John")}>Change Name</button> */}
        
        <div style={{display:'flex', flexDirection: 'row', flexWrap: 'wrap'}}>
        {printStudentCard}
        </div>  

        <input placeholder="name" onChange = {()=>setNewStudent}></input>
        <input placeholder="age" onChange = {()=>setNewStudent}></input>

        <button onClick={addToList}>AddStudent to the List</button>

    </>
}

//understand how states works, how it is initialized and how it is updated. 
//Understand how to use map function to render a list of items. Understand how to pass props to a child component. 
// Understand how to use useState hook to manage state in a functional component.