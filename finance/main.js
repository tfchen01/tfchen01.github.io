// 瀏覽器環境請確保已引入 CryptoJS：
// <script src="https://cdnjs.cloudflare.com/ajax/libs/crypto-js/4.1.1/crypto-js.min.js"></script>

const BANK_OPTIONS = {
    "第一銀行": "第一銀行_enc.json",
    "台灣中小企銀": "台灣中小企銀_enc.json"
};

// 全域狀態
let currentQuestions = [];
let currentQuizIndex = -1;
let currentCorrectOriginalIndex = -1;

/**
 * 使用 AES-256-CBC 解密字串，支援中英文。
 * 對應 Python 端的加密邏輯。
 */
function decrypt(key, encrypted) {
    if (typeof CryptoJS === 'undefined') {
        throw new Error("CryptoJS 尚未載入。請確保 HTML 中已包含 <script src='...'></script> 且載入成功。");
    }

    // 1. 透過 SHA-256 產生 32 bytes (256 bits) 的密鑰
    const keyHash = CryptoJS.SHA256(key);

    // 2. 取前 16 bytes (128 bits) 作為初始化向量 (IV)
    // 在 CryptoJS 中，wordArray 每個 word 是 4 bytes，所以取前 4 個 words
    const iv = CryptoJS.lib.WordArray.create(keyHash.words.slice(0, 4));

    // 3. 執行 AES 解密
    const decrypted = CryptoJS.AES.decrypt(encrypted, keyHash, {
        iv: iv,
        mode: CryptoJS.mode.CBC,
        padding: CryptoJS.pad.Pkcs7
    });
    
    // 4. 轉換回 UTF-8 字串
    return decrypted.toString(CryptoJS.enc.Utf8);
}

/**
 * 給定與此腳本相同路徑下的 JSON 檔名，讀取內容、解密並解析為 JSON 物件。
 * 在瀏覽器中，這需要透過相對路徑的 fetch 達成。
 */
async function decryptJSONFile(key, filename) {
    // 使用相對路徑讀取同資料夾下的檔案
    const response = await fetch(`./${filename}`);
    if (!response.ok) {
        throw new Error(`無法讀取檔案 "${filename}": ${response.statusText}`);
    }
    const encryptedData = await response.text();
    const decryptedStr = decrypt(key, encryptedData.trim());
    return JSON.parse(decryptedStr);
}

/**
 * 隨機抽取題目並顯示
 */
function showNextQuestion() {
    if (currentQuestions.length === 0) return;

    const quizArea = document.getElementById('quiz-area');
    const resultArea = document.getElementById('result');
    quizArea.style.display = 'block';
    resultArea.innerHTML = '';

    // 隨機選題
    const randomIndex = Math.floor(Math.random() * currentQuestions.length);
    const questionData = currentQuestions[randomIndex];
    
    const questionText = questionData[0];
    const options = questionData[1];
    currentCorrectOriginalIndex = questionData[2];

    document.getElementById('question-text').textContent = `${randomIndex + 1}. ${questionText}`;

    // 準備選項 (保留原始索引以供核對)
    let shuffledOptions = options.map((text, index) => ({ text, originalIndex: index }));
    
    // 隨機打亂選項 (Fisher-Yates Shuffle)
    for (let i = shuffledOptions.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffledOptions[i], shuffledOptions[j]] = [shuffledOptions[j], shuffledOptions[i]];
    }

    const optionsContainer = document.getElementById('options-container');
    optionsContainer.innerHTML = '';

    shuffledOptions.forEach((opt, idx) => {
        const label = String.fromCharCode(65 + idx); // A, B, C...
        const btn = document.createElement('button');
        btn.className = 'option-btn';
        btn.textContent = `${label}. ${opt.text}`;
        btn.onclick = () => checkAnswer(opt.originalIndex, options[currentCorrectOriginalIndex]);
        optionsContainer.appendChild(btn);
    });
}

function checkAnswer(selectedIdx, correctText) {
    const resultArea = document.getElementById('result');
    if (selectedIdx === currentCorrectOriginalIndex) {
        resultArea.innerHTML = `<span class="correct">⭕ 正確！</span><br>正確答案是：${correctText}`;
    } else {
        resultArea.innerHTML = `<span class="wrong">❌ 錯誤。</span><br>正確答案是：${correctText}`;
    }
}
