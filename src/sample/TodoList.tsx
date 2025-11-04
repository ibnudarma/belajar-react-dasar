import Todo, { type TodoProps } from "./Todo";

export default function TodoList(){

    const data: TodoProps[] = [
        {
            id: 1,
            text: "Belajar React Dasar",
            isCompleted: true
        },
        {
            id: 2,
            text: "Belajar React Router",
            isCompleted: true
        },
        {
            id:3,
            text: "Belajar React State Management",
            isCompleted: true
        },
        {
            id: 4,
            text: "Belajar React Contact Management",
            isCompleted: false
        },
    ]

    // const todos = data.map((todo) => {
    //    return <Todo key={todo.id} {...todo}/>
    // })

    return (
        <ul>
            {data.map((todo) => (
                <Todo key={todo.id} {...todo} />
            ))}
        </ul>
    )
}
