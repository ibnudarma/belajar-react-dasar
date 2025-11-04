export interface TodoProps {
  id: number
  text: string
  isCompleted: boolean
}

export default function Todo({ text, isCompleted }: TodoProps) {
    if(isCompleted){
        return (
            <li>{text}✅</li>
        )
    } else {
        return (
            <li>{text}</li>
            )
        }
}
