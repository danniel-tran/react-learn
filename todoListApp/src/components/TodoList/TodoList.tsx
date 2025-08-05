import React, { useCallback } from "react";
import styles from "./todoList.module.scss";
import TaskInput from "../TaskInput";
import { TaskInputMode } from "../../types/enum";
import TaskList from "../TaskList";
import { Todo } from "../../types/todo.type";
import { flushSync } from "react-dom";


export default function TodoList(props: any) {
    let [todos, setTodos] = React.useState<Todo[]>([]);
    let [currentTodo, setCurrentTodo] = React.useState<Todo | null>(null);

    type getTodoStore = (currentTodo: Todo[]) => Todo[];

    let saveTodo = (todos: Todo[]) => {
        localStorage.setItem("todos", JSON.stringify(todos));
    }


    let editTodo = (name: string) => {
        if (currentTodo == null) {
            return;
        }

        setCurrentTodo((prev: Todo | null) => {
            if (prev == null) return null;
            return {
                ...prev,
                name: name
            }
        })
    }
    let addTodo = (name: string) => {
        if (!name || name.trim() === "") {
            return;
        }
        let newTodo: Todo = {
            id: Date.now().toString(),
            name: name,
            done: false
        };
        let newTodos = [...todos, newTodo];
        setTodos(newTodos);
        saveTodo(newTodos);
    }

    let finishEditTodo = () => {
        flushSync(() => {
            setTodos((prev: Todo[]) => {
                return prev.map(todo => {
                    if (todo.id === currentTodo?.id) {
                        return currentTodo;
                    }
                    return todo;
                });
            });
        });
        setCurrentTodo(null);
        saveTodo(todos);

    }
    let deleteTodo = (id: string) => {
        flushSync(() => {
            setTodos((prev: Todo[]) => {
                return prev.filter(todo => todo.id !== id);
            });
        });

        saveTodo(todos);
    }
    let startEditTodo = (id: string) => {
        let todo = todos.find(todo => todo.id === id);
        if (!todo) return;
        setCurrentTodo({ ...todo });
    }



    return <div className={styles.todoList}>
        <TaskInput
            editTodo={editTodo}
            addTodo={addTodo}
            
            placeholder="Nhập công việc"
            finishEditTodo={finishEditTodo}
            currentTodo={currentTodo}
        />

        <div>
            <TaskList
                deleteTodo={deleteTodo}
                isDone={false}
                startEditTodo={startEditTodo}
                tasks={todos.filter(todo => todo.done == false)}
            />

            <TaskList
                deleteTodo={deleteTodo}
                isDone={true}
                startEditTodo={startEditTodo}
                tasks={todos.filter(todo => todo.done == true)}
            />
        </div>
    </div>;
}
