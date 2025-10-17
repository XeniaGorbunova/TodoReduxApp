import type { FC } from "react";
import { useAppSelector } from "../../hooks/useAppSelector";
import { clearTodos, getAllTodosSelector } from "../../redux/slices/todosSlice";
import { TodoItem } from "../TodoItem/TodoItem";
import { useAppDispatch } from "../../hooks/useAppDispatch";

export const TodoList: FC = () => {
    const todos = useAppSelector(getAllTodosSelector);
    const dispatch = useAppDispatch();

    const clearTodosHandler = () => {
        dispatch(clearTodos());
    }

    return (
        <>
        <ul className="list-group mb-4">
            {todos.map((todo, index) => <TodoItem key={todo.id} {...todo} index={index} />)}
        </ul>
        <button type="button" className="btn btn-danger mx-1" onClick={clearTodosHandler}>
                Clear all
        </button>
        </>
    );
}