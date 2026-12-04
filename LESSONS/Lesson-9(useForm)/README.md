React Урок 9

Формы с библиотекой React Hook Form

Формы собирают данные пользователя, проверяют их и передают дальше. React Hook Form (RHF) помогает регистрировать поля, получать значения, показывать ошибки и отправлять данные, уменьшая объём ручного управления состоянием каждого поля.

ВАЖНО useForm — это хук библиотеки react-hook-form, а не встроенный хук React. Сначала установи пакет: npm install react-hook-form.

1. Основные части useForm

register — подключает input, select или textarea к форме и задаёт правила проверки.

handleSubmit — проверяет поля, собирает значения и вызывает обработчик успешной отправки.

formState.errors — содержит ошибки полей; по нему показывают подсказки.

formState.isSubmitting — показывает, выполняется ли асинхронная отправка.

formState.isDirty — показывает, менял ли пользователь значение относительно исходного.

formState.isValid — показывает результат валидации с учётом настроек формы.

2. Простая форма с проверкой

import { useForm } from 'react-hook-form';

function SignupForm() {
const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm();

async function onSubmit(data) {
console.log(data);
// здесь можно отправить данные на сервер
}

return (

<form onSubmit={handleSubmit(onSubmit)}>
<label htmlFor="email">Email</label>
<input
id="email"
type="email"
{...register('email', {
required: 'Введите email',
pattern: { value: /^\S+@\S+\.\S+$/, message: 'Проверьте формат email' }
})}
/>
{errors.email && <p>{errors.email.message}</p>}

      <button type="submit" disabled={isSubmitting}>
        {isSubmitting ? 'Отправка...' : 'Зарегистрироваться'}
      </button>
    </form>

);
}

Синтаксис {...register("email", rules)} добавляет нужные обработчики и атрибуты к полю. handleSubmit вызывает onSubmit только после успешной проверки; ошибочные данные доступны в formState.errors.

ПАМЯТКА Каждое поле должно иметь уникальное имя в register. Текст ошибки удобно показывать рядом с соответствующим полем.

3. Правила валидации

Правила передают вторым аргументом в register. Часто используют required, minLength, maxLength, min, max, pattern и validate.

{...register('username', {
required: 'Введите имя',
minLength: { value: 4, message: 'Нужно не меньше 4 символов' },
maxLength: { value: 12, message: 'Не больше 12 символов' },
validate: value => value.trim().length > 0 || 'Имя не может быть пустым'
})}

validate позволяет написать собственную проверку. Функция возвращает true при успехе или строку с сообщением об ошибке. Асинхронная проверка также возможна, например запросить у сервера, свободно ли имя.

4. Состояние формы и watch

formState помогает управлять интерфейсом по текущему статусу формы: показать ошибку, заблокировать кнопку при отправке или отметить изменённые поля. watch(name) позволяет следить за одним полем и использовать его актуальное значение в интерфейсе.

const { register, watch } = useForm();
const email = watch('email');

return (

  <form>
    <input {...register('email')} placeholder="Email" />
    <p>Сейчас введено: {email}</p>
  </form>
);

ПРО ПРОИЗВОДИТЕЛЬНОСТЬ Подписывайся через watch только на те значения, которые действительно нужны для отображения. Чем больше формы и подписок, тем важнее следить за лишними обновлениями.

5. Режимы проверки mode

Параметр mode в useForm задаёт, когда запускать проверку до первой успешной отправки:

onSubmit — при отправке формы; режим по умолчанию и часто менее навязчивый.

onBlur — когда пользователь уходит из поля.

onChange — при каждом изменении; обратная связь быстрее, но проверок больше.

onTouched — после первого ухода из поля, далее при его изменениях.

all — и при изменении, и при потере фокуса.

const form = useForm({ mode: 'onBlur' });

НЕ ПУТАЙ mode задаёт стартовую стратегию проверки. reValidateMode отдельно управляет повторной проверкой после отправки; обычно достаточно оставить его значение по умолчанию, если нет особых требований.

6. Порядок работы с формой

Установи react-hook-form и импортируй useForm.

Вызови useForm и возьми register, handleSubmit и нужные части formState.

Зарегистрируй поля, задай правила и понятные сообщения.

Покажи ошибки рядом с полями.

Передай handleSubmit(onSubmit) в onSubmit формы.

Выбери mode, исходя из того, когда пользователь должен увидеть обратную связь.

ИТОГ register связывает поля с RHF, handleSubmit проверяет и собирает данные, errors объясняет ошибки, formState сообщает о состоянии формы, а watch отслеживает конкретные значения.

useForm() Создаёт механизм управления формой
register() Подключает поле к форме
handleSubmit() Обрабатывает отправку и проверку данных
formState() Предоставляет состояние формы, включая ошибки
watch() Позволяет наблюдать за значениями полей
validation Проверяет обязательные поля, длину, формат и т. д.
mode Определяет, когда запускать валидацию

import { useForm } from "react-hook-form";
function TextArea() {}
function Input({ type, placeholder, name, register, validateObj }) {
return (
<input
type={type}
placeholder={placeholder}
name={name}
{...register(name, validateObj)}
/>
);
}
function Select() {}
function Button() {}
function Form({ children, mode }) {
const { register, handleSubmit } = useForm({ mode });
return <form>{children}</form>;
}
function RegistrationForm({ mode }) {
return (
<Form mode={mode}>
<Input />
<Input />
<Input />
<Select />
<TextArea />
<Button />
</Form>
);
}
function LoginForm({ mode }) {
return (
<Form mode={mode}>
<Input />
<Input />
<Button />
</Form>
);
}
function App() {
return (
<div>
<RegistrationForm mode="onBlur" />
<LoginForm mode="onChange" />
</div>
);
}
