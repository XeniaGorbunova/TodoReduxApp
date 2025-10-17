import { useState, type ChangeEvent, type FC, type FormEvent } from "react";
import { useAppDispatch } from "../../hooks/useAppDispatch";
import { addNewTodo } from "../../redux/slices/todosSlice";

export const AddNewTodo: FC = () => {
    const [title, setTitle] = useState('');
    const dispatch = useAppDispatch();

    const submitHandler = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const todoTitle = title.trim();

        if (todoTitle) {
            dispatch(addNewTodo(todoTitle));
            setTitle('');
        }
    }

    const changeHandler = (e: ChangeEvent<HTMLInputElement>) => {
        setTitle(e.target.value);
    }

    return (
        <form onSubmit={submitHandler}>
            <div className="mb-3">
                <input type="text" placeholder="Todo title..." className="form-control mb-4" aria-describedby="todo title" value={title} onChange={changeHandler} />
                <button type="submit" className="btn btn-primary">Submit</button>
            </div>
        </form>
    );
}