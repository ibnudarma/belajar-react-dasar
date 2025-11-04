export interface TodoProps {
  text: string;
  isCompleted: boolean;
}

export default function Todo({ text, isCompleted }: TodoProps) {
    if(isCompleted){
        return (
            <li>
            <del>{text}</del>
            </li>
        )
    } else {
        return (
            <li>{text}</li>
            )
        }
}
