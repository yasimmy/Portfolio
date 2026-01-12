@echo off
setlocal enabledelayedexpansion
chcp 65001 >nul
echo ========================================
echo   Portfolio CMS - Автоматическая установка
echo ========================================
echo.

REM Проверка наличия Node.js
echo [1/7] Проверка Node.js...
where node >nul 2>&1
if %ERRORLEVEL% NEQ 0 (
    echo [ОШИБКА] Node.js не найден!
    echo Пожалуйста, установите Node.js с https://nodejs.org/
    pause
    exit /b 1
)
echo [✓] Node.js найден
node --version 2>nul
if errorlevel 1 (
    echo [ПРЕДУПРЕЖДЕНИЕ] Не удалось получить версию Node.js
)
echo.

REM Проверка наличия npm
echo [2/7] Проверка npm...
where npm >nul 2>&1
if %ERRORLEVEL% NEQ 0 (
    echo [ОШИБКА] npm не найден!
    pause
    exit /b 1
)
echo [✓] npm найден
npm --version 2>nul
if errorlevel 1 (
    echo [ПРЕДУПРЕЖДЕНИЕ] Не удалось получить версию npm
)
echo.
echo [i] Продолжаю выполнение...
echo.

REM Проверка наличия .env файла
echo [3/7] Проверка .env файла...
if not exist .env (
    echo [i] Создание .env файла...
    if exist .env.example (
        copy .env.example .env >nul 2>&1
        if errorlevel 1 (
            echo [ОШИБКА] Не удалось скопировать .env.example
        ) else (
            echo [✓] .env файл создан из .env.example
        )
    ) else (
        echo [i] Создаю базовый .env файл...
        (
            echo PORT=5000
            echo NODE_ENV=development
            echo JWT_SECRET=your-super-secret-jwt-key-change-in-production
            echo DATABASE_URL="file:./prisma/dev.db"
            echo ANALYTICS_ENABLED=true
            echo ANALYTICS_IP_ANONYMIZATION=true
            echo ANALYTICS_RETENTION_DAYS=90
        ) > .env 2>nul
        if exist .env (
            echo [✓] Базовый .env файл создан
        ) else (
            echo [ОШИБКА] Не удалось создать .env файл
        )
    )
) else (
    echo [✓] .env файл уже существует
)
echo.

REM Проверка package.json
echo [4/7] Проверка package.json...
if not exist package.json (
    echo [ОШИБКА] package.json не найден!
    echo Убедитесь, что вы находитесь в правильной директории проекта
    echo Текущая директория: %CD%
    pause
    exit /b 1
)
echo [✓] package.json найден
echo.

REM Установка зависимостей
echo [5/7] Установка зависимостей...
echo Это может занять несколько минут, пожалуйста подождите...
echo.
if exist node_modules (
    echo [i] Папка node_modules найдена, обновляю зависимости...
) else (
    echo [i] Папка node_modules не найдена, устанавливаю зависимости...
)
echo.
echo Выполняю команду: npm install
echo.
npm install
set INSTALL_ERROR=%ERRORLEVEL%
if !INSTALL_ERROR! NEQ 0 (
    echo.
    echo [ОШИБКА] Не удалось установить зависимости!
    echo Код ошибки: !INSTALL_ERROR!
    echo.
    echo Попробуйте запустить: install-force.bat
    pause
    exit /b 1
)
echo.
echo [✓] Зависимости установлены/обновлены
echo.

REM Генерация Prisma Client
echo [6/7] Генерация Prisma Client...
echo.
echo Выполняю команду: npm run db:generate
echo.
call npm run db:generate
set GENERATE_ERROR=%ERRORLEVEL%
if !GENERATE_ERROR! NEQ 0 (
    echo.
    echo [ОШИБКА] Не удалось сгенерировать Prisma Client!
    echo Код ошибки: !GENERATE_ERROR!
    echo.
    echo Попробую альтернативный способ: npx prisma generate
    npx prisma generate
    set GENERATE_ERROR2=%ERRORLEVEL%
    if !GENERATE_ERROR2! NEQ 0 (
        echo [ОШИБКА] Альтернативный способ тоже не сработал!
        pause
        exit /b 1
    )
)
echo.
echo [✓] Prisma Client сгенерирован
echo.

REM Инициализация базы данных
echo [7/7] Инициализация базы данных...
echo.
echo Выполняю команду: npm run db:push
echo.
call npm run db:push
set PUSH_ERROR=%ERRORLEVEL%
if !PUSH_ERROR! NEQ 0 (
    echo.
    echo [ОШИБКА] Не удалось инициализировать базу данных!
    echo Код ошибки: !PUSH_ERROR!
    echo.
    echo Попробую альтернативный способ: npx prisma db push
    npx prisma db push
    set PUSH_ERROR2=%ERRORLEVEL%
    if !PUSH_ERROR2! NEQ 0 (
        echo [ОШИБКА] Альтернативный способ тоже не сработал!
        pause
        exit /b 1
    )
)
echo.
echo [✓] База данных инициализирована
echo.

echo ========================================
echo   Установка завершена успешно!
echo ========================================
echo.
echo Публичный сайт: http://localhost:3000
echo Админ-панель:   http://localhost:3000/admin/login
echo Логин:          root
echo Пароль:         root
echo.
echo Нажмите любую клавишу для запуска проекта...
pause >nul
echo.
echo ========================================
echo   Запуск серверов...
echo ========================================
echo.
echo Backend:  http://localhost:5000
echo Frontend: http://localhost:3000
echo.
echo Для остановки нажмите Ctrl+C
echo.
echo Запускаю npm run dev...
echo.

REM Запуск проекта
npm run dev

echo.
echo Серверы остановлены.
pause
