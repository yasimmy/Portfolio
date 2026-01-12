@echo off
chcp 65001 >nul
echo ========================================
echo   Исправление проблем
echo ========================================
echo.

REM Проверка .env файла
echo [0/3] Проверка .env файла...
if not exist .env (
    echo [i] .env файл не найден, создаю...
    (
        echo PORT=5000
        echo NODE_ENV=development
        echo JWT_SECRET=your-super-secret-jwt-key-change-in-production
        echo DATABASE_URL="file:./prisma/dev.db"
        echo ANALYTICS_ENABLED=true
        echo ANALYTICS_IP_ANONYMIZATION=true
        echo ANALYTICS_RETENTION_DAYS=90
    ) > .env
    echo [✓] .env файл создан
) else (
    echo [✓] .env файл существует
)
echo.

echo [1/3] Генерация Prisma Client...
call npm run db:generate
if %ERRORLEVEL% NEQ 0 (
    echo Попробую альтернативный способ...
    npx prisma generate
    if %ERRORLEVEL% NEQ 0 (
        echo [ОШИБКА] Не удалось сгенерировать Prisma Client!
        pause
        exit /b 1
    )
)
echo [✓] Prisma Client сгенерирован
echo.

echo [2/3] Инициализация базы данных...
call npm run db:push
if %ERRORLEVEL% NEQ 0 (
    echo Попробую альтернативный способ...
    npx prisma db push
    if %ERRORLEVEL% NEQ 0 (
        echo [ОШИБКА] Не удалось инициализировать базу данных!
        pause
        exit /b 1
    )
)
echo [✓] База данных инициализирована
echo.

echo [3/3] Проверка готовности...
if exist node_modules (
    echo [✓] node_modules найден
) else (
    echo [ОШИБКА] node_modules не найден! Запустите: npm install
    pause
    exit /b 1
)

if exist prisma\dev.db (
    echo [✓] База данных создана
) else (
    echo [ПРЕДУПРЕЖДЕНИЕ] База данных не найдена
)

echo.
echo ========================================
echo   Готово!
echo ========================================
echo.
echo Теперь можно запустить: npm run dev
echo.
pause
