import { useState } from "react";
import StudentCard from "./StudentCard";

export default function MoreApp(){
    const [student, setStudent] = useState("Sheena");

    const [studentList, setStudentList] = useState([ //creates an array of students
        "Sheena", "John", "Doe" 
    ]);

    
    const printStudentList = studentList.map(stud => <p>{stud}</p>);
    //this variable is a function that maps through the studentList array and returns a paragraph element for each student in the list. The map function takes each student (stud) and creates a new paragraph element with the student's name as its content. The resulting array of paragraph elements is stored in the printStudentList variable, which can be rendered in the JSX to display the list of students on the screen.
    //map executes a code for each item in your array and returns a new array with the results. In this case, it creates a paragraph element for each student in the list.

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

    const addToList = setStudetnList2([...studentList2, newStudent])
    // ... means a copy of the student list

    return <>
        {student}
        <button onClick={() => setStudent("John")}>Change Name</button>
        {printStudentCard}

        <button onClick={}>AddStudent to the List</button>

    </>
}