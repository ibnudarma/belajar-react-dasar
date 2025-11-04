export default function HelloWorld(){
    const text: string = "belajar ReactJS"
    return (
        <>
        <div className="m-3 p-3">
            <h1 className="text-red-500 text-4xl">Hello World</h1>
            <p>{text}</p>
        </div>
        </>
    )
}
