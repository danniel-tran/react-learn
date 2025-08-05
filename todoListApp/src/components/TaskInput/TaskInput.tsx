import React from "react";
import styles from "./taskInput.module.scss";
import PropTypes from 'prop-types';
import { TodoType } from "../../PropTypes/todo.propTypes";
import { Todo } from "../../types/todo.type";


interface TaskInputProps {
    editTodo: (name: string) => void,
    addTodo(name: string): void,
    placeholder?: string | null,
    finishEditTodo: () => void,
    currentTodo?: Todo | null
}

export default function TaskInput(props: TaskInputProps) {
    let [text, setText] = React.useState<string>("");
    let placeholder: string = props.placeholder ?? "";
    let onChangeInput = (event: React.ChangeEvent<HTMLInputElement>) => {
        let value: string = event.target.value;
        if (currentTodo) {
            props.editTodo(value);
            return;
        }
        setText(value);
    }

    let submitTodos = (event: React.MouseEvent<HTMLElement>) => {
        if (!text || text.trim() === '') return;
        if (props.currentTodo) {
            props.finishEditTodo();
            return;
        }
        props.addTodo(text.trim());
        setText("");    
    }
    let currentTodo = props.currentTodo;
    return <div className={`${styles.form} mb-2`}>
        <input
            type="text"
            value={currentTodo ? currentTodo.name : text}
            onChange={onChangeInput}
            placeholder={placeholder ?? ""}
        />
        <button type='button' onClick={submitTodos}>{currentTodo ? '✔️' : '➕'}</button>
    </div>;
}

TaskInput.propTypes = {
    value: PropTypes.string,
    editTodo: PropTypes.func.isRequired,
    addTodo: PropTypes.func.isRequired,
    placeholder: PropTypes.string,
    currentTodo: TodoType
}
