React Урок 13

Основы управления состоянием с Redux

Redux помогает управлять общими данными приложения в одном месте. Компонент сообщает, что произошло, отправляя action; reducer рассчитывает новое состояние; store хранит его и уведомляет подключённые компоненты.

КОРОТКАЯ СХЕМА Компонент → dispatch(action) → reducer → новое состояние в store → обновлённый интерфейс.

1. Когда нужен Redux

Если нескольким удалённым компонентам нужны одни и те же данные, локальное состояние и цепочки props могут усложнить приложение. Redux централизует такие данные, задаёт единый путь их изменения и облегчает отладку. Для небольшого состояния, используемого одним компонентом или его ближайшими детьми, useState или Context обычно проще.

2. Четыре ключевых понятия

Store — хранилище общего состояния приложения. Состояние читают через интеграцию React-Redux; изменения инициируют отправкой action.

Action — обычный объект, описывающий событие. Обязательное поле — type; дополнительные данные часто кладут в payload.

Action creator — функция, которая собирает action-объект, чтобы не создавать его вручную в каждом месте.

Reducer — чистая функция (state, action) => newState. Она выбирает изменение по action.type и возвращает новое состояние.

ПРАВИЛО Reducer не должен менять старое состояние напрямую, выполнять запросы или другие побочные эффекты. Для массива и объекта возвращай обновлённую копию.

3. Классический пример: счётчик

// actions.js
export const increment = () => ({ type: 'INCREMENT' });
export const decrement = () => ({ type: 'DECREMENT' });

// reducer.js
const initialState = { count: 0 };
function counterReducer(state = initialState, action) {
switch (action.type) {
case 'INCREMENT': return { ...state, count: state.count + 1 };
case 'DECREMENT': return { ...state, count: state.count - 1 };
default: return state;
}
}

Компонент отправляет действие с помощью store.dispatch(increment()). Reducer возвращает новое состояние, а подписанный интерфейс показывает обновлённый count.

4. Подключить Redux к React

В классической настройке создавали store из reducer и оборачивали приложение в Provider из react-redux. Provider делает store доступным компонентам ниже по дереву.

// классический учебный вариант
import { createStore } from 'redux';
import { Provider } from 'react-redux';
const store = createStore(counterReducer);

<Provider store={store}>
  <App />
</Provider>

В уроке компоненты подключаются через connect. mapStateToProps выбирает данные из store и превращает их в props; mapDispatchToProps передаёт компоненту функции, отправляющие actions.

const mapStateToProps = state => ({ count: state.count });
const mapDispatchToProps = dispatch => ({
increment: () => dispatch({ type: 'INCREMENT' }),
});
export default connect(mapStateToProps, mapDispatchToProps)(Counter);

СОВРЕМЕННАЯ ЗАМЕТКА connect и createStore полезны для понимания старого Redux-кода. Для новых Redux-приложений официальные рекомендации ведут к Redux Toolkit: configureStore, createSlice и хуки useSelector/useDispatch.

5. Actions, types и payload

Типы действий лучше хранить в константах, чтобы не повторять строки и уменьшить риск опечатки. Payload содержит данные, нужные reducer-у.

export const ADD_TODO = 'ADD_TODO';
export const REMOVE_TODO = 'REMOVE_TODO';
export const TOGGLE_TODO = 'TOGGLE_TODO';

export const addTodo = (id, text) => ({
type: ADD_TODO,
payload: { id, text },
});
export const removeTodo = id => ({
type: REMOVE_TODO, payload: { id },
});

6. Reducer для списка задач

const initialState = [];
function todosReducer(state = initialState, action) {
switch (action.type) {
case ADD_TODO:
return [...state, { ...action.payload, completed: false }];
case REMOVE_TODO:
return state.filter(todo => todo.id !== action.payload.id);
case TOGGLE_TODO:
return state.map(todo => todo.id === action.payload.id
? { ...todo, completed: !todo.completed }
: todo);
default:
return state;
}
}

Здесь spread и методы map/filter создают новые массивы и объекты. Не используй push, splice или прямое присваивание полей существующего state.

7. Современный Redux Toolkit

Redux Toolkit упрощает создание store, типов действий, action creators и reducer-ов. В createSlice reducers описывают реакции на действия, а Toolkit автоматически создаёт действия и позволяет писать обновления в удобном стиле (иммутабельность обеспечивает Immer).

import { configureStore, createSlice } from '@reduxjs/toolkit';

const counterSlice = createSlice({
name: 'counter',
initialState: 0,
reducers: {
increment: state => state + 1,
decrement: state => state - 1,
},
});

export const { increment, decrement } = counterSlice.actions;
export const store = configureStore({
reducer: { counter: counterSlice.reducer },
});

import { useDispatch, useSelector } from 'react-redux';
import { increment } from './counterSlice';

function Counter() {
const count = useSelector(state => state.counter);
const dispatch = useDispatch();
return <button onClick={() => dispatch(increment())}>{count} +1</button>;
}

ЧТО ВАЖНО ДЛЯ УРОКА Понимание store → action → reducer остаётся основой. Примеры с createStore, ручными типами, action creators и connect показывают механику; в новом коде обычно выбирают Redux Toolkit.

Короткая памятка

Store хранит общее состояние; Provider передаёт доступ к нему React-компонентам.

Action говорит, что произошло; payload несёт данные.

Reducer по типу action вычисляет новое состояние чисто и без мутаций.

connect подключает state и dispatch к props; современная альтернатива — useSelector/useDispatch.

Для нового проекта начни с Redux Toolkit и configureStore/createSlice.

ИТОГ Redux упорядочивает общее состояние через actions и reducers. Учебные примеры объясняют принцип, а Redux Toolkit сокращает шаблонный код для практического применения.
