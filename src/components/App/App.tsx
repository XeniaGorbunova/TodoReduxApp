
import { AddNewTodo } from 'components/AddNewTodo/AddNewTodo'
import './App.scss'
import { TodoList } from 'components/TodoList/TodoList'

export const App = () => {

  return (
      <div>
        <AddNewTodo />
        <TodoList />
      </div>
  )
}
