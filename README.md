# Видеомонтаж vm2026 — учебный проект по пособию «Программирование: учебный проект на JavaScript»

## Что внутри

Учебный сайт по теме **видеомонтаж** на стеке Node.js + Express + MongoDB +
EJS. Повторяет структуру и порядок пунктов пособия (главы 4–10, до последнего
блока 10.8):

1. **main** — стартовый проект express с шаблонизатором ejs, `.gitignore`,
   три иллюстрации в `public/images`: `montage.png`, `color.png`, `sound.png`.
2. **vm_4_2** — маршруты `/montage`, `/color`, `/sound` (простые ответы) и картинки.
3. **vm_4_3** — общий шаблон `views/video.ejs` с переменными `title`, `picture`, `desc`.
4. **vm_4_4** — подключение `ejs-locals` и layout `views/layout/page.ejs`.
5. **vm_5_1** — подключение Bootstrap 5 через CDN.
6. **vm_5_2** — навигационное меню «Видеомонтаж / Монтаж / Цветокоррекция / Звук».
7. **vm_6_1** — `mongodb` и `createDB.js` (тестовая база `test2026`).
8. **vm_6_2** — `data.js` с тремя видеоуроками.
9. **vm_6_3** — посев: база `vm2026`, коллекция `videos`, `insertMany(data)`.
10. **vm_7_1** — `mongoose` и `testMongoose.js`.
11. **vm_7_2** — схема mongoose и метод схемы.
12. **vm_7_3** — модель `Video` (`models/video.js`, поля `title`, `nick`, `avatar`, `desc`, `created`).
13. **vm_8_1** — подключение `mongoose.connect('mongodb://localhost/vm2026')` в `app.js`.
14. **vm_8_2** — роутер `routes/videos.js` с параметром `:nick`.
15. **vm_8_3** — запрос `Video.find({nick: req.params.nick})` и вывод в шаблон `video`.
16. **vm_8_4** — ссылки меню на `/videos/...`, чистка `routes/index.js`.
17. **vm_9_1** — `express-session`, cookie `maxAge: 60 * 1000`.
18. **vm_9_2** — `res.cookie('greeting', 'Hi!!!')`.
19. **vm_9_3** — `connect-mongo`, сохранение сессии в MongoDB (`sessions`).
20. **vm_9_4** — счётчик посещений в `req.session.counter`, вывод в шаблоне.
21. **vm_9_5** — middleware `createMenu.js`, глобальная переменная `nav`.
22. **vm_10_1** — страница `/logreg` с формой и ссылкой «Войти».
23. **vm_10_2** — модель `User` (`models/user.js`, `hashedPassword`, `salt`, виртуальное поле `password`).
24. **vm_10_3** — форма отправляет `POST /logreg` с полями `username`, `password`.
25. **vm_10_4** — регистрация/вход и `checkPassword`.
26. **vm_10_5** — middleware `createUser.js`, глобальная переменная `user`, приветствие.
27. **vm_10_6** — сообщение об ошибке «Пароль не верный».
28. **vm_10_7** — кнопка «Выйти» и маршрут `POST /logout`.
29. **vm_10_8** — middleware `checkAuth.js`, закрытие страниц `/videos/:nick`.

Ветки выстроены в одну цепочку: каждая следующая создана от предыдущей
(`git log --graph --oneline --all` это видно). На кончике каждой ветки —
код соответствующего пункта.

## Данные

- База: `vm2026`
- Коллекция видеоуроков: `videos` (3 документа из `data.js`)
- Коллекция сессий: `sessions`
- Пользователи: `users`

Страницы: `/` (главная, счётчик, приветствие), `/logreg` (регистрация и вход),
`/videos` (заглушка роутера), `/videos/:nick` — материалы только для
залогиненного пользователя (`montage`, `color`, `sound`).

## Запуск

```powershell
npm install
node createDB.js   # при запущенной MongoDB
npm start          # http://localhost:3000
```

## Проверка

- `node --check` — синтаксис всех JS-файлов на каждой из 29 веток.
- Smoke-проверка рендера с моками mongoose (без запуска MongoDB): `/`,
  `/logreg`, `/videos`, `/videos/montage` без авторизации (редирект на `/`),
  с авторизацией — страница видеоурока, несуществующий ник — 500 с отрисовкой
  `error.ejs`.
- `node_modules` в репозиторий не попал (`.gitignore`).
