React Урок 11

Маршрутизация с React Router

Роутинг связывает адрес в браузере с экраном приложения. Благодаря React Router можно переходить между страницами SPA без полной перезагрузки, создавать динамические адреса и программно перенаправлять пользователя.

ГЛАВНОЕ BrowserRouter включает маршрутизацию, Routes и Route выбирают страницу, Link создаёт переход, а хуки читают или меняют информацию о маршруте.

1. Установить и подключить роутер

Установи библиотеку в проект командой npm install react-router-dom. Оберни приложение в BrowserRouter один раз у корня, обычно в index.js или main.jsx. Компоненты маршрутизации должны быть внутри него.

import { BrowserRouter } from 'react-router-dom';
import { createRoot } from 'react-dom/client';
import App from './App';

createRoot(document.getElementById('root')).render(
<BrowserRouter><App /></BrowserRouter>
);

СВЕРЬСЯ С ПРОЕКТОМ Синтаксис точки входа зависит от шаблона и версии проекта: CRA обычно использует index.js, Vite — main.jsx. Смысл тот же: обернуть корень приложения в BrowserRouter.

2. Описать маршруты и навигацию

Routes содержит набор Route. У Route path задаёт URL-путь, а element — JSX компонента, который надо показать при совпадении. Link и NavLink выполняют клиентский переход без перезагрузки страницы.

import { Routes, Route, NavLink } from 'react-router-dom';
import Home from './Home';
import About from './About';

function App() {
return (
<>

<nav>
<NavLink to="/">Главная</NavLink>
<NavLink to="/about">О нас</NavLink>
</nav>
<Routes>
<Route path="/" element={<Home />} />
<Route path="/about" element={<About />} />
</Routes>
</>
);
}

NavLink похож на Link, но также знает, активен ли его адрес. Это удобно для выделения текущего пункта меню. В актуальном React Router можно задать className функцией, получающей isActive.

<NavLink to="/about" className={({ isActive }) => isActive ? 'active' : ''}>
О нас
</NavLink>

НЕ ПУТАЙ Обычный <a href="..."> может полностью перезагрузить страницу. Для перехода внутри SPA используй Link или NavLink.

3. useNavigate — перейти из кода

useNavigate возвращает функцию navigate. Она нужна, когда переход должен произойти после действия: успешной отправки формы, входа или проверки условия.

import { useNavigate } from 'react-router-dom';

function LoginButton() {
const navigate = useNavigate();
function handleLogin() {
// выполнить вход
navigate('/profile');
}
return <button onClick={handleLogin}>Войти</button>;
}

По умолчанию переход добавляет запись в историю браузера. С { replace: true } текущая запись заменяется. Можно передать временное состояние маршрута вторым аргументом: navigate('/done', { state: { message: 'Готово' } }).

4. useLocation — узнать текущий адрес

useLocation возвращает объект текущего местоположения. Часто используют pathname (путь), search (строка query-параметров) и state (переданное состояние перехода).

import { useLocation } from 'react-router-dom';

function CurrentPageInfo() {
const location = useLocation();
return <p>Текущий путь: {location.pathname}</p>;
}

5. useParams — прочитать динамическую часть URL

Если путь содержит двоеточие, например /user/:userId, значение userId зависит от адреса. useParams возвращает объект с именованными параметрами маршрута.

// В таблице маршрутов
<Route path="/user/:userId" element={<User />} />

// В компоненте User
import { useParams } from 'react-router-dom';

function User() {
const { userId } = useParams();
return <h1>Пользователь № {userId}</h1>;
}

Переход на /user/42 покажет userId равным строке "42". Если значение нужно использовать как число, преобразуй его и проверь корректность.

6. Частые ошибки и порядок настройки

Не обернули приложение в BrowserRouter — хуки и компоненты роутера не найдут контекст.

Забыли импортировать компонент страницы или указали неверный путь.

Использовали <a> для внутреннего перехода и получили перезагрузку.

Путь /user/:id в Route не совпадает с именем, которое читают из useParams.

Хук useNavigate, useLocation или useParams вызван вне компонента, который находится внутри роутера.

Порядок работы

Установи react-router-dom.

Оберни корневой компонент в BrowserRouter.

Создай компоненты страниц.

Опиши пути в Routes и Route.

Добавь Link/NavLink для меню.

При необходимости используй useNavigate, useLocation или useParams.

ИТОГ Route сопоставляет URL с компонентом. Link и NavLink помогают переходить между страницами. useNavigate выполняет переход из кода, useLocation читает текущий URL, useParams достаёт значения из динамического пути.

Задание
Настройка React-приложения с использованием библиотеки React Router

1. В папке components создайте два файла: Home.js и About.js:
2. В Home.js создайте функциональный компонент, отображающий заголовок и текст главной страницы.
3. В About.js создайте функциональный компонент, отображающий заголовок и текст страницы "О нас".
4. Настройте файл index.js так, чтобы в приложении работал роутинг, а именно, импортируйте
   BrowserRouter из ‘react-router-dom’ и оберните <App /> в <BrowserRouter>.
5. Откройте файл src/App.js и настройте маршруты с использованием компонентов Routes, Route из
   react-router-dom:
6. Импортируйте компоненты Home и About.
7. Создайте навигационное меню с помощью Link, чтобы можно было переходить на соответствующие
   страницы.
8. Настройте маршруты для отображения компонентов Home и About.
9. Запустите проект снова и проверьте, что маршруты работают корректно, перейдя по различным URL
   вашего приложения, соответствующим компонентам Home и About.
