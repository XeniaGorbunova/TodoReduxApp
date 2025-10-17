import type { FC } from "react";
import type { Todo } from "../../models/Todo";
import { useAppDispatch } from "../../hooks/useAppDispatch";
import { changeTodoStatus, deleteTodo } from "../../redux/slices/todosSlice";

interface TodoItemProps extends Todo {
    index: number;
}

export const TodoItem: FC<TodoItemProps> = ({
    id, title, status, index
}) => {
    const dispatch = useAppDispatch();

    const statusHandler = () => dispatch(changeTodoStatus(id));
    const deleteHandler = () => dispatch(deleteTodo(id));

    return (
        <li className="list-group-item d-flex align-items-center justify-content-space-between">
            <span className="me-5">
                {index + 1}. {title}
            </span>
            <span className="d-flex ms-auto">
                <button type="button" className="btn btn-primary mx-1" onClick={statusHandler}>
                    {status ? 'Undone' : 'Done'}
                </button>
                <button type="button" className="btn btn-danger mx-1" onClick={deleteHandler}>
                    Delete
                </button>
            </span>
        </li>
    );
}