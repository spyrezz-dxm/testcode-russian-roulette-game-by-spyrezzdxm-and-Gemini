<!DOCTYPE html>
<html lang="ru">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Russian Roulette | By Spyrezz & Gemini</title>
    <style>
        body {
            background-color: #0a0a0a;
            color: #00ff00;
            font-family: 'Courier New', Courier, monospace;
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            height: 100vh;
            margin: 0;
            text-align: center;
        }
        .terminal {
            border: 2px solid #00ff00;
            padding: 20px;
            box-shadow: 0 0 15px #00ff00;
            background: #000;
            max-width: 80%;
        }
        h1 { font-size: 1.5rem; text-transform: uppercase; }
        p { font-size: 1rem; color: #008800; }
        .btn {
            margin-top: 20px;
            padding: 10px 20px;
            background: #00ff00;
            color: #000;
            border: none;
            cursor: pointer;
            font-weight: bold;
            font-family: inherit;
        }
        .btn:hover { background: #008800; color: #fff; }
    </style>
</head>
<body>

    <div class="terminal">
        <h1>Russian Roulette System v1.0</h1>
        <p>Инициализация протоколов безопасности...</p>
        <p>Связь с Gemini установлена.</p>
        <button class="btn" onclick="menu()">ЗАПУСТИТЬ ИГРУ</button>
    </div>

    <script>
        // --- ТВОЙ ИГРОВОЙ ДВИЖОК ---

        let enemy = { attemps: 3 };
        let player = { attemps: 3, items: [], balance: 5000 };
        let namePlayer = "";

        // Секретные проверки при старте
        function startGame() {
            namePlayer = prompt("Привет, это русская рулетка. Напиши свое имя:");
            if (namePlayer === "ЯХУЕСОС" || namePlayer === "ADMIN" || namePlayer === "67") {
                alert("Кого ты подловить удумал? / Не, чота ты попутал брадок");
            } else {
                alert("Приятно познакомиться, " + namePlayer);
                menu();
            }
        }

        // --- МАГАЗИН ---
        function shop() {
            let howBuy = prompt("Баланс: " + player.balance + "\n1. ENERGETIK (2000)\n2. SHEILD (1500)\nВыход: EXIT").toUpperCase();

            if (howBuy === "ENERGETIK") {
                if (player.balance >= 2000) {
                    player.balance -= 2000;
                    player.items.push("ENERGETIK");
                    alert("Куплено! Баланс: " + player.balance);
                } else { alert("Недостаточно кровавых монет!"); }
                shop();
            } else if (howBuy === "SHEILD") {
                if (player.balance >= 1500) {
                    player.balance -= 1500;
                    player.items.push("SHEILD");
                    alert("Куплено! Баланс: " + player.balance);
                } else { alert("Недостаточно кровавых монет!"); }
                shop();
            } else { menu(); }
        }

        // --- ЛОГИКА БОЯ ---
        function monsterTurn(chance) {
            alert("--- ХОД МОНСТРА ---");
            if (Math.random() <= chance) {
                enemy.attemps--;
                alert("ВЫСТРЕЛ! Монстр ранен. Осталось: " + enemy.attemps);
            } else {
                alert("Щелчок. Монстру повезло.");
            }
            checkGameOver();
        }

        function playerTurn(pChance, mChance) {
            alert("--- ВАШ ХОД ---");
            let usedShield = false;

            if (player.items.includes("SHEILD")) {
                if (prompt("Использовать SHEILD? (USE/NO)").toUpperCase() === "USE") {
                    usedShield = true;
                    player.items.splice(player.items.indexOf("SHEILD"), 1);
                    alert("Щит активирован!");
                }
            }

            if (player.items.includes("ENERGETIK") && player.attemps < 3) {
                if (prompt("Использовать ENERGETIK? (+1 жизнь) (USE/NO)").toUpperCase() === "USE") {
                    player.attemps++;
                    player.items.splice(player.items.indexOf("ENERGETIK"), 1);
                    alert("Жизнь восстановлена!");
                }
            }

            alert("Вы нажимаете на курок...");
            if (Math.random() <= pChance) {
                if (usedShield) { alert("*ВЫСТРЕЛ*! Щит спас вас!"); } 
                else {
                    player.attemps--;
                    alert("*ВЫСТРЕЛ*! Вы ранены! Осталось: " + player.attemps);
                }
            } else { alert("Щелчок... Тишина."); }

            if (player.attemps > 0 && enemy.attemps > 0) {
                monsterTurn(mChance);
            } else {
                checkGameOver();
            }
        }

        // --- РЕЖИМЫ ---
        function playEasy() { playerTurn(0.1, 0.35); }
        function playNormal() { playerTurn(0.19, 0.19); }
        function playHard() { 
            player.attemps = 1; 
            playerTurn(0.4, 0.2); 
        }

        function checkGameOver() {
            if (player.attemps <= 0) {
                alert("Сочувствую, " + namePlayer + ". Вы проиграли всё.");
                player.balance = 0;
                resetStats();
            } else if (enemy.attemps <= 0) {
                alert("ПОБЕДА! +3000 монет!");
                player.balance += 3000;
                resetStats();
            }
        }

        function resetStats() {
            player.attemps = 3;
            enemy.attemps = 3;
            menu();
        }

        // --- МЕНЮ ---
        function menu() {
            if (!namePlayer) { startGame(); return; }

            let action = prompt("RULES | PLAY | SHOP | CREDITS").toUpperCase();

            if (action === "PLAY") {
                let diff = prompt("Выбери сложность: EASY | NORMAL | HARD").toUpperCase();
                if (diff === "EASY") playEasy();
                else if (diff === "HARD") playHard();
                else playNormal();
            } else if (action === "SHOP") {
                shop();
            } else if (action === "RULES") {
                alert("Цель: выжить. Покупайте вещи в SHOP. Шанс смерти зависит от сложности.");
                menu();
            } else if (action === "CREDITS") {
                alert("Создатели: Spyrezz и Gemini (лучший друг).");
                menu();
            } else {
                menu();
            }
        }
    </script>
</body>
</html>

 
