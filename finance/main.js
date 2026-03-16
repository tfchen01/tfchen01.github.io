// 瀏覽器環境請確保已引入 CryptoJS：
// <script src="https://cdnjs.cloudflare.com/ajax/libs/crypto-js/4.1.1/crypto-js.min.js"></script>

const BANK_OPTIONS = {
    "第一銀行": ["第一銀行113年第二次新進人員甄試試題(113.11.10考試).json", "第一銀行113年新進人員甄選試題(113.4.20考試).json", "112年第一銀行(112年11月04日考試).json", "112年第一銀行(112年05月21日考試).json", "111年第一銀行(二招)(111年11月05日考試).json", "111第一銀行(111年3月27日考試).json", "110第一銀行(110年9月5日考試).json", "第一銀行109年新進人員甄選試題.json", "108年一銀(二招).json", "108年一銀(一招)(此考題較偏,其餘正常).json", "107一銀(二招).json", "107一銀(一招).json", "(一銀106未考洗錢防制法).json", ],
    "台灣中小企銀": ["台灣中小企銀113年第二次新進人員甄試試題(113.11.9考試).json", "台企銀113年新進人員甄選試題(113.4.21考試).json", "台灣企銀113年新進人員甄選試題(113.4.21考試).json", "112年台灣中小企銀(112年09月24日考試).json", "112年台灣企銀(112年03月11日考試).json", ],
    "彰化銀行": ["彰化銀行113年新進人員甄選試題(113.5.11考試).json", "112年彰化銀行(112年04月19日考試).json", "111彰化銀行(111年4月16日考試).json", "108年彰銀(二招).json", "108年彰銀(一招).json", "107彰銀.json", "106彰化銀行.json", ],
    "合作金庫": ["106合作金庫(第二次)試題(合庫107年起筆試未考洗錢防制法).json", ],
    "高雄銀行": ["106高雄銀行.json", ],
};

// 全域狀態
let currentQuestions = [];
let historyPointer = -1;
let currentCorrectOriginalIndex = -1;

/**
 * 檔案內容快取 (key: filename -> value: decrypted data)
 * 避免重複進行 Fetch 與耗時的 AES 解密運算。
 */
const fileCache = new Map();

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
 * 取得標準化的加密檔名（確保具有 enc_ 前綴）
 */
function getEncryptedFilename(filename) {
    return filename.startsWith("enc_") ? filename : "enc_" + filename;
}

/**
 * 給定與此腳本相同路徑下的 JSON 檔名，讀取內容、解密並解析為 JSON 物件。
 * 在瀏覽器中，這需要透過相對路徑的 fetch 達成。
 */
async function decryptJSONFile(key, filename) {
    // 使用 key 與 filename 組合作為快取鍵值，確保若金鑰變更時不會讀到舊資料
    const cacheKey = `${key}_${filename}`;
    if (fileCache.has(cacheKey)) {
        return fileCache.get(cacheKey);
    }

    // 使用相對路徑讀取同資料夾下的檔案
    const response = await fetch(`./${filename}`);
    if (!response.ok) {
        throw new Error(`無法讀取檔案 "${filename}": ${response.statusText}`);
    }
    const encryptedData = await response.text();
    const decryptedStr = decrypt(key, encryptedData.trim());
    const data = JSON.parse(decryptedStr);

    // 存入快取
    fileCache.set(cacheKey, data);
    return data;
}

/**
 * 根據選取的銀行名稱載入所有相關題目。
 * 會自動在檔名前加上 "enc_" 前綴，並記錄檔案與項目的索引供編號使用。
 */
async function loadBankQuestions(bankName, key) {
    currentQuestions = [];
    historyPointer = -1;
    const fileList = BANK_OPTIONS[bankName];
    if (!fileList) throw new Error("找不到該銀行的題庫配置");

    let lastError = null;
    for (let i = 0; i < fileList.length; i++) {
        const originalName = fileList[i];
        const filename = getEncryptedFilename(originalName);

        try {
            const data = await decryptJSONFile(key, filename);
            // data 格式：[[題目, 選項, 答案索引], ...]
            data.forEach((item, j) => {
                currentQuestions.push([
                    item[0], // 題目
                    item[1], // 選項
                    item[2], // 答案索引
                    i + 1,   // 檔案索引 (1 起算)
                    j + 1    // 項目索引 (1 起算)
                ]);
            });
        } catch (error) {
            console.error(`無法載入或解密檔案 ${filename}:`, error);
            lastError = error;
        }
    }

    if (currentQuestions.length === 0 && lastError) {
        throw lastError;
    }

    // 隨機打亂題目順序 (Fisher-Yates Shuffle)，確保同一輪內不重複
    for (let i = currentQuestions.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [currentQuestions[i], currentQuestions[j]] = [currentQuestions[j], currentQuestions[i]];
    }

    showNextQuestion();
}

/**
 * 計算特定銀行的總題數（僅讀取不載入測驗）
 */
async function getBankTotalCount(bankName, key) {
    const fileList = BANK_OPTIONS[bankName];
    if (!fileList) return 0;

    let total = 0;
    for (const originalName of fileList) {
        const filename = getEncryptedFilename(originalName);
        try {
            const data = await decryptJSONFile(key, filename);
            if (Array.isArray(data)) {
                total += data.length;
            }
        } catch (error) {
            console.error(`計算 ${filename} 題數失敗:`, error);
            // 如果解密失敗，向上拋出錯誤以利介面顯示「金鑰錯誤」
            throw error;
        }
    }
    return total;
}

/**
 * 隨機抽取題目並顯示
 */
function showNextQuestion() {
    if (currentQuestions.length === 0) return;

    // 如果還沒到最後一題，則指針加 1 並渲染
    if (historyPointer < currentQuestions.length - 1) {
        historyPointer++;
        renderQuestion(historyPointer);
    } else {
        alert("已經是最後一題了！本輪練習已完成。");
    }
}

/**
 * 回到上次作答的題目
 */
function showPreviousQuestion() {
    if (historyPointer > 0) {
        historyPointer--;
        renderQuestion(historyPointer);
    }
}

/**
 * 渲染題目內容
 */
function renderQuestion(qIndex) {
    const quizArea = document.getElementById('quiz-area');
    const resultArea = document.getElementById('result');
    quizArea.style.display = 'block';
    resultArea.innerHTML = '';

    // 根據是否有上一題切換按鈕顏色
    const prevBtn = document.getElementById('prev-btn');
    if (historyPointer > 0) {
        prevBtn.style.backgroundColor = '#007bff'; // 藍色
    } else {
        prevBtn.style.backgroundColor = '#6c757d'; // 灰色
    }

    const questionData = currentQuestions[qIndex];
    const questionText = questionData[0];
    const options = questionData[1];
    currentCorrectOriginalIndex = questionData[2];

    const fileIdx = questionData[3];
    const itemIdx = questionData[4];
    const formattedId = `${String(fileIdx).padStart(3, '0')}.${String(itemIdx).padStart(3, '0')}`;
    
    document.getElementById('question-text').textContent = `${formattedId} ${questionText}`;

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
