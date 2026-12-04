React Урок 10

Динамический сайт с данными сервера

Цель урока — собрать приложение с постами: получить данные через REST API, показать список и отправить новый пост с помощью формы. React отвечает за интерфейс, API — за обмен данными с сервером.

СХЕМА Пользователь → React-компонент → Axios-запрос → REST API → ответ сервера → обновлённый интерфейс.

1. REST API и Mock API

REST API — способ, по которому приложение обращается к серверу за данными или отправляет изменения. API предоставляет адреса ресурсов (endpoints), например /posts. MockAPI — тестовый сервис, который имитирует API и хранит учебные ресурсы без создания собственного сервера.

В примере пост может содержать id, title и content (или text — используй имя поля, принятое в своём API). После создания ресурса сервис выдаёт endpoint; в коде подставляй именно свой адрес.

GET — получить список или одну запись.

POST — создать новую запись.

PUT — заменить запись целиком.

PATCH — изменить часть записи.

DELETE — удалить запись.

ВАЖНО Названия полей и точный URL определяются настройками API. Если сервер ожидает text, а отправить content, ресурс может сохраниться не так, как нужно.

2. Структура проекта и компонентов

src/
components/
Header.jsx логотип и навигация
PostList.jsx загрузка и показ списка постов
Post.jsx одна запись и её действия
PostForm.jsx создание или редактирование поста
styles/ CSS Modules компонентов
assets/ изображения и другие ресурсы
App.jsx собирает страницу

App задаёт общий экран и размещает Header, PostList и PostForm. PostList получает коллекцию записей и создаёт компонент Post для каждого элемента. PostForm собирает и отправляет данные. Такое разделение упрощает поддержку и повторное использование.

3. Дизайн и стили

Перед вёрсткой изучи макет Figma: структуру блоков, цвета, отступы, шрифты и изображения. Экспортируй нужные ресурсы в assets. Для стилей урок использует CSS Modules, например PostForm.module.css; подключай их как объект и применяй className={styles.form}.

import styles from './PostForm.module.css';

function PostForm() {
return <form className={styles.form}>...</form>;
}

Шрифт можно подключить через ссылку в index.html, CSS import или локальные файлы шрифта с @font-face. После подключения задай его в CSS Modules и проверь визуально в браузере.

4. Загрузить и показать посты

Axios упрощает HTTP-запросы и возвращает Promise. Для начальной загрузки вызови GET в useEffect, сохрани response.data в state и отрисуй массив через map. Обрабатывай состояния загрузки и ошибки, чтобы пользователь понимал, что происходит.

import { useEffect, useState } from 'react';
import axios from 'axios';

function PostList() {
const [posts, setPosts] = useState([]);
const [loading, setLoading] = useState(true);
const [error, setError] = useState('');

useEffect(() => {
async function loadPosts() {
try {
const response = await axios.get('YOUR_API_URL/posts');
setPosts(response.data);
} catch {
setError('Не удалось загрузить посты');
} finally {
setLoading(false);
}
}
loadPosts();
}, []);

if (loading) return <p>Загрузка...</p>;
if (error) return <p>{error}</p>;
return <div>{posts.map(post => <Post key={post.id} post={post} />)}</div>;
}

ЗАМЕНИ YOUR_API_URL — условная подпись. Вставь URL проекта MockAPI или другого сервера, иначе запрос не сработает.

5. Отправить пост через форму

React Hook Form управляет полями формы, а Axios отправляет готовые данные. register подключает поля, handleSubmit собирает и проверяет значения, reset очищает форму после успешного ответа.

import { useForm } from 'react-hook-form';
import axios from 'axios';

function PostForm() {
const { register, handleSubmit, reset, formState: { isSubmitting } } = useForm();

async function onSubmit(data) {
try {
await axios.post('YOUR_API_URL/posts', data);
reset();
} catch (error) {
console.error('Не удалось отправить пост', error);
}
}

return (
<form onSubmit={handleSubmit(onSubmit)}>
<input {...register('title', { required: true })} placeholder="Заголовок" />
<textarea {...register('content', { required: true })} placeholder="Текст поста" />
<button type="submit" disabled={isSubmitting}>
{isSubmitting ? 'Отправка...' : 'Опубликовать'}
</button>
</form>
);
}

После успешного POST список может обновиться повторным GET или добавлением созданной записи в состояние списка. Если сервер возвращает созданный объект, удобнее использовать его ответ.

6. Порядок сборки мини-проекта

Создай ресурс posts в MockAPI и запиши его endpoint и названия полей.

Подготовь папки компонентов, стилей и assets.

Собери Header и основной экран по макету Figma.

Реализуй PostList: загрузку, отображение, состояния ожидания и ошибки.

Сделай Post и PostForm; подключи регистрацию и проверку полей.

Отправь POST и проверь, что запись появляется в API и интерфейсе.

Сверь интерфейс с макетом и проверь ошибки запросов.

ИТОГ REST API хранит и отдаёт данные; Axios выполняет запросы; useEffect подходит для начальной загрузки; React Hook Form собирает и проверяет ввод; компоненты разделяют интерфейс на понятные части.
