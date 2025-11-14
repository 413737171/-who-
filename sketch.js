const names = [
    "林婉清", "夏語晨", "蕭奕婕", "20歲", "21歲", "22歲", 
    "男生", "女生", "教科系", "資工系", "英文系", 
    "活潑", "愛音樂", "自閉", "電影"
];

// 關鍵線索名字
const keyClues = ["蕭奕婕", "21歲", "女生", "教科系", "活潑", "愛音樂", "電影"];

// 不會進入榜單的選項
const excludeFromList = ["林婉清", "夏語晨", "20歲", "22歲", "男生", "資工系", "英文系", "自閉"];

// 線索確認訊息
const clueConfirmations = [
    "線索確認！",
    "一擊命中！ (Bullseye!)",
    "(Unlock Successful!)",
    "幹得漂亮！ (Well done! Keep going.)",
    "Bingo！又收穫一個線索。"
];

// 幽默激勵語 (可以根據需要擴充)
const motivationalQuotes = [
    "哎呀，暴露一個線索！這下你離真相又近一步啦！",
    "別灰心，至少你點得很準！這個線索就當是獎勵吧。",
    "點得好！你這是對未知的探索，還是單純手癢？",
    "恭喜解鎖！下一位，麻煩動作快一點！",
    "線索已收錄！你以為點擊很容易嗎？其實還真挺容易的。",
    "這個名字消失了，但它活在榜單裡！繼續加油！",
    "你點擊的速度，比我午飯消失的速度還快！優秀！",
    "喔豁！一個重要線索！看來你的偵探天賦要覺醒了！",
    "成功移除一個干擾項！你真是個斷捨離大師！"
];

const bubbleArea = document.getElementById('bubble-area');
const clueList = document.getElementById('clue-list');
const messageBox = document.getElementById('motivational-message');
const restartButton = document.getElementById('restart-button');

/**
 * 隨機獲取一個幽默激勵語
 * @param {string} name - 被點擊的名字
 */
function getRandomQuote(name) {
    // 檢查是否為關鍵線索
    if (keyClues.includes(name)) {
        const randomIndex = Math.floor(Math.random() * clueConfirmations.length);
        return clueConfirmations[randomIndex];
    } else {
        const randomIndex = Math.floor(Math.random() * motivationalQuotes.length);
        return motivationalQuotes[randomIndex];
    }
}

/**
 * 處理泡泡點擊事件
 * @param {Event} event - 點擊事件對象
 */
function handleBubbleClick(event) {
    const bubble = event.currentTarget;
    const name = bubble.querySelector('span').textContent;

    // 1. 泡泡消失動畫
    bubble.classList.add('disappear');

    // 2. 更新榜單 (只有不在排除清單中的名字才會加入榜單)
    if (!excludeFromList.includes(name)) {
        // 先移除佔位符
        const currentPlaceholder = document.querySelector('.clue-list .placeholder');
        if (currentPlaceholder) {
            currentPlaceholder.remove();
        }
        const listItem = document.createElement('li');
        listItem.textContent = name;
        clueList.appendChild(listItem);
    }

    // 3. 顯示激勵語
    const quote = getRandomQuote(name);
    messageBox.textContent = quote;
    messageBox.classList.add('show');

    // 4. 延遲移除激勵語和泡泡元素
    setTimeout(() => {
        messageBox.classList.remove('show');
    }, 1500); // 1.5秒後隱藏激勵語

    setTimeout(() => {
        // 確保泡泡消失動畫結束後再從 DOM 中移除
        bubble.remove(); 
    }, 500); // 0.5秒後從 DOM 移除，與 CSS 轉場時間一致

    // 移除點擊監聽器，防止重複點擊
    bubble.removeEventListener('click', handleBubbleClick);
}


/**
 * 初始化：生成泡泡
 */
function initializeBubbles() {
    // 按照原始順序排列
    names.forEach((name, index) => {
        const bubble = document.createElement('div');
        bubble.classList.add('bubble');
        
        // 內嵌名字
        const nameSpan = document.createElement('span');
        nameSpan.textContent = name;
        bubble.appendChild(nameSpan);

        // 為每個泡泡設置不同的動畫延遲，讓浮動效果更自然
        bubble.style.animationDelay = `${Math.random() * 2}s`;
        bubble.style.animationDuration = `${4 + Math.random() * 2}s`;
        
        // 添加點擊監聽器
        bubble.addEventListener('click', handleBubbleClick);
        
        // 添加到泡泡區域（網格會自動排列）
        bubbleArea.appendChild(bubble);
    });
}

/**
 * 重置遊戲
 */
function resetGame() {
    // 清除所有泡泡
    bubbleArea.innerHTML = '';
    
    // 重置榜單
    clueList.innerHTML = '<li class="placeholder">點擊泡泡開始解鎖線索吧！</li>';
    
    // 隱藏激勵語
    messageBox.classList.remove('show');
    messageBox.textContent = '';
    
    // 重新生成泡泡
    initializeBubbles();
}

// 頁面加載完成後執行初始化
document.addEventListener('DOMContentLoaded', () => {
    initializeBubbles();
    
    // 添加重新開始按鈕的點擊事件
    restartButton.addEventListener('click', resetGame);
});