import React from "react";
import styles from "./taskList.module.scss";
import { Todo } from "../../types/todo.type";

interface TaskListProps {
    tasks: Todo[],
    startEditTodo: (id: string) => void,
    deleteTodo: (id: string) => void,
    isDone: boolean
}

export default function TaskList(props: TaskListProps) {
    let { startEditTodo, deleteTodo, isDone, tasks } = props;
    return <div className="mb-2">
        <div>
            <h2 className={styles.title}>{isDone ? "Hoàn thành" : "Chưa hoàn thành"}</h2>
            <div>
                {tasks.map((task) => (
                    <div key={task.id} className={styles.task}>
                        <span><input type="checkbox" checked={task.done} /></span>
                        <span className={`${styles.taskName} ${isDone ? styles.taskNameDone : ''}`}>{task.name}</span>
                        <div className={styles.taskActions}>
                            <button className={styles.taskBtn} onClick={() => startEditTodo(task.id)}>
                                🖊️
                            </button>
                            <button className={styles.taskBtn} onClick={() => deleteTodo(task.id)}>
                                🗑️
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>

    </div>;
}

