import type { Todo } from "../models/Todo";

export interface InitialReduxState {
    todos: Todo[];
}

export const getInitState = (): InitialReduxState => {
    return {todos: []};
}

export const initState = getInitState();