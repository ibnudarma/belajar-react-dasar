import Todo, { type TodoProps } from "./Todo";

export default function TodoList(){

    const data: TodoProps[] = [
        {
            text: "Belajar React Dasar",
            isCompleted: true
        },
        {
            text: "Belajar React Router",
            isCompleted: true
        },
        {
            text: "Belajar React State Management",
            isCompleted: true
        },
        {
            text: "Belajar React Contact Management",
            isCompleted: false
        },
    ]

    const todos = data.map((todo) => {
       return <Todo {...todo}/>
    })

    return (
        <ul>
            {todos}
        </ul>
    )
}
