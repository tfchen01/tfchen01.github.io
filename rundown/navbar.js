const localStorage_keys = ['events_data', 'people_data', 'room_assignments', 'jobs_data'];

document.addEventListener("DOMContentLoaded", () => {
    const navHTML = `
        <style> 
            html { overflow-y: scroll; } 
            .modal_overlay {
                position: fixed; top: 0; left: 0; width: 100%; height: 100%;
                background: rgba(0,0,0,0.5); display: flex; align-items: center; justify-content: center; z-index: 9999;
                color: #333;
            }
            .modal_content {
                background: white; padding: 25px; border-radius: 12px; width: 320px; 
                box-shadow: 0 10px 25px rgba(0,0,0,0.3);
            }
            .modal_content h3 { margin-top: 0; margin-bottom: 20px; font-size: 1.2rem; border-bottom: 1px solid #eee; padding-bottom: 10px; }
            .export_options { margin: 15px 0; line-height: 2.2; }
            .export_options label { cursor: pointer; display: flex; align-items: center; gap: 10px; font-size: 1rem; }
            .export_options input[type="checkbox"] { width: 18px; height: 18px; cursor: pointer; }
            .export_filename { margin: 20px 0; }
            .export_filename label { display: block; margin-bottom: 8px; font-weight: bold; font-size: 0.9rem; }
            .export_filename_container { display: flex; align-items: center; gap: 5px; }
            .export_filename_container input { flex-grow: 1; padding: 8px 10px; border: 1px solid #ccc; border-radius: 4px; font-size: 0.9rem; }
            .modal_actions { margin-top: 25px; display: flex; justify-content: flex-end; gap: 10px; }
            .modal_actions button { padding: 8px 20px; border-radius: 6px; border: none; cursor: pointer; transition: background 0.2s; font-size: 0.95rem; }
            .btn_cancel { background: #eee; color: #666; }
            .btn_cancel:hover { background: #ddd; }
            .btn_confirm { background: #4e73df; color: white; }
            .btn_confirm:hover { background: #2e59d9; }
            .btn_danger { background: #dc3545; color: white; }
            .btn_danger:hover { background: #bb2d3b; }
            .nav_delete { background: #dc3545; }
            .nav_delete:hover { background: #bb2d3b; }
        </style>
        <nav id="nav_banner">
            <a id="nav_event"  class="nav_item" href="event.html" > 總流程   </a>
            <a id="nav_people" class="nav_item" href="people.html"> 人員管理 </a>
            <a id="nav_room"   class="nav_item" href="room.html"  > 房間分配 </a>
            <a id="nav_job"    class="nav_item" href="job.html"   > 工作安排 </a>
            
            <div style="flex-grow: 1;"></div>             <!-- 左右對齊填充物 -->

            <a id="nav_savecsv" class="nav_item" onclick="saveCsvData()"   title="輸出表格 (Excel可讀)"> 輸出CSV </a>
            <a id="nav_export"  class="nav_item" onclick="exportAllData()" title="匯出所有資料 (電腦閱讀格式，存檔備份用)"> 匯出 </a>
            <a id="nav_import"  class="nav_item" onclick="importAllData()" title="匯入先前資料"> 匯入 </a>
            <a id="nav_delete"  class="nav_item nav_delete" onclick="openDeleteModal()" title="刪除所選資料"> 刪除 </a>
        </nav>
        <div id="export_modal" class="modal_overlay" style="display:none;" onclick="if(event.target===this) closeExportModal()">
            <div class="modal_content">
                <h3>匯出設定</h3>
                <div class="export_options">
                    <label><input type="checkbox" id="export_events" checked> 總流程</label>
                    <label><input type="checkbox" id="export_people" checked> 人員管理</label>
                    <label><input type="checkbox" id="export_room" checked> 房間分配</label>
                    <label><input type="checkbox" id="export_jobs" checked> 工作安排</label>
                </div>
                <div class="export_filename">
                    <label>檔案名稱</label>
                    <div class="export_filename_container">
                        <input type="text" id="export_filename_input">
                        <span>.json</span>
                    </div>
                </div>
                <div class="modal_actions">
                    <button class="btn_cancel" onclick="closeExportModal()">取消</button>
                    <button class="btn_confirm" onclick="executeExport()">確認匯出</button>
                </div>
            </div>
        </div>
        <div id="delete_modal" class="modal_overlay" style="display:none;" onclick="if(event.target===this) closeDeleteModal()">
            <div class="modal_content">
                <h3>刪除資料</h3>
                <p>刪除前會先自動匯出一份包含所有資料的完整備份。</p>
                <div class="export_options">
                    <label><input type="checkbox" id="delete_events"> 總流程</label>
                    <label><input type="checkbox" id="delete_people"> 人員管理</label>
                    <label><input type="checkbox" id="delete_room"> 房間分配</label>
                    <label><input type="checkbox" id="delete_jobs"> 工作安排</label>
                </div>
                <div class="modal_actions">
                    <button class="btn_cancel" onclick="closeDeleteModal()">取消</button>
                    <button class="btn_danger" onclick="executeDelete()">確認刪除</button>
                </div>
            </div>
        </div>`;
    document.body.insertAdjacentHTML('afterbegin', navHTML);

    // 動態計算 Navbar 高度並設為 CSS 變數
    const updateNavHeight = () => {
        const nav = document.getElementById('nav_banner');
        if (nav) {
            document.documentElement.style.setProperty('--nav-height', nav.offsetHeight + 120 + 'px');
        }
    };

    window.addEventListener('resize', updateNavHeight);
    updateNavHeight(); // 初始執行

    const path = window.location.pathname;
    if (path.endsWith('event.html')) {
        document.getElementById('nav_event').classList.add('active');
    } else if (path.endsWith('people.html')) {
        document.getElementById('nav_people').classList.add('active');
    } else if (path.endsWith('room.html')) {
        document.getElementById('nav_room').classList.add('active');
    } else if (path.endsWith('job.html')) {
        document.getElementById('nav_job'   ).classList.add('active');
    } else {
        // No active tab for other pages or index
    }

    // 監聽匯出選項變化，即時更新檔名
    ['export_events', 'export_people', 'export_room', 'export_jobs'].forEach(id => {
        const el = document.getElementById(id);
        if (el) el.addEventListener('change', updateExportFilename);
    });

    function updateExportFilename() {
        const now = new Date();
        const timestamp = now.getFullYear() + 
            String(now.getMonth() + 1).padStart(2, '0') + 
            String(now.getDate()).padStart(2, '0') + "_" +
            String(now.getHours()).padStart(2, '0') + 
            String(now.getMinutes()).padStart(2, '0');
        
        let contentTags = "";
        if (document.getElementById('export_events').checked) contentTags += "_流程";
        if (document.getElementById('export_people').checked) contentTags += "_人員";
        if (document.getElementById('export_room').checked) contentTags += "_房間";
        if (document.getElementById('export_jobs').checked) contentTags += "_工作";
        
        const input = document.getElementById('export_filename_input');
        if (input) input.value = `${timestamp}${contentTags}`;
    }

    // 匯出資料功能
    window.exportAllData = function() {
        const modal = document.getElementById('export_modal');
        if (modal) {
            modal.style.display = 'flex';
            updateExportFilename();
        }
    };

    window.closeExportModal = function() {
        const modal = document.getElementById('export_modal');
        if (modal) modal.style.display = 'none';
    };

    function downloadJsonData(keys, filename) {
        const dataToExport = {};
        keys.forEach(key => {
            const item = localStorage.getItem(key);
            if (item !== null) {
                try {
                    dataToExport[key] = JSON.parse(item);
                } catch (e) {
                    dataToExport[key] = item;
                    console.warn(`無法將 localStorage 項目 "${key}" 解析為 JSON。`);
                }
            }
        });

        const jsonString = JSON.stringify(dataToExport, null, 2);
        const blob = new Blob([jsonString], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `${filename}.json`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    }

    window.executeExport = function() {
        const keysMap = {
            'export_events': 'events_data',
            'export_people': 'people_data',
            'export_room': 'room_assignments',
            'export_jobs': 'jobs_data'
        };
        const selectedKeys = Object.keys(keysMap)
            .filter(id => document.getElementById(id).checked)
            .map(id => keysMap[id]);

        const filename = document.getElementById('export_filename_input').value || 'export_data';
        downloadJsonData(selectedKeys, filename);
        closeExportModal();
    };

    window.openDeleteModal = function() {
        const modal = document.getElementById('delete_modal');
        if (modal) modal.style.display = 'flex';
    };

    window.closeDeleteModal = function() {
        const modal = document.getElementById('delete_modal');
        if (modal) modal.style.display = 'none';
    };

    window.executeDelete = function() {
        const keysMap = {
            'delete_events': 'events_data',
            'delete_people': 'people_data',
            'delete_room': 'room_assignments',
            'delete_jobs': 'jobs_data'
        };
        const selectedKeys = Object.keys(keysMap)
            .filter(id => document.getElementById(id).checked)
            .map(id => keysMap[id]);

        if (selectedKeys.length === 0) {
            alert('請至少選擇一項要刪除的資料。');
            return;
        }

        try {
            const now = new Date();
            const timestamp = now.getFullYear() +
                String(now.getMonth() + 1).padStart(2, '0') +
                String(now.getDate()).padStart(2, '0') + "_" +
                String(now.getHours()).padStart(2, '0') +
                String(now.getMinutes()).padStart(2, '0');
            downloadJsonData(localStorage_keys, `完整備份_${timestamp}`);
            selectedKeys.forEach(key => localStorage.removeItem(key));
            closeDeleteModal();
            alert('已刪除所選資料。頁面將重新載入。');
            location.reload();
        } catch (e) {
            console.error('刪除資料前匯出備份失敗:', e);
            alert('完整備份匯出失敗，未刪除任何資料。');
        }
    };

    // 匯入資料功能
    window.importAllData = function() {
        if (!confirm('警告：匯入資料將會覆蓋現有人員和工作資料。您確定要繼續嗎？')) {
            return;
        }

        const input = document.createElement('input');
        input.type = 'file';
        input.accept = 'application/json';
        input.onchange = async (event) => {
            const file = event.target.files[0];
            if (!file) return;

            try {
                const fileContent = await file.text();
                const importedData = JSON.parse(fileContent);
                localStorage_keys.forEach(key => {
                    if (importedData[key] !== undefined) {
                        localStorage.setItem(key, JSON.stringify(importedData[key]));
                    }
                });

                alert('資料匯入成功！頁面將重新載入以套用變更。');
                location.reload();
            } catch (e) {
                console.error('匯入資料失敗:', e);
                alert('匯入資料失敗。請確保檔案有效。');
            }
        };
        input.click(); // 觸發檔案選擇對話框
    };

    // 輸出CSV功能
    window.saveCsvData = async function() {
        const events = JSON.parse(localStorage.getItem('events_data') || '[]');
        const jobs = JSON.parse(localStorage.getItem('jobs_data') || '[]');
        const people = JSON.parse(localStorage.getItem('people_data') || '[]');

        // 建立姓名縮寫邏輯
        const lastNameMap = new Map();
        people.forEach(p => {
            if (p.name_ && p.name_.length >= 2) {
                const lastTwo = p.name_.slice(-2);
                if (!lastNameMap.has(lastTwo)) {
                    lastNameMap.set(lastTwo, []);
                }
                lastNameMap.get(lastTwo).push(p.name_);
            }
        });
        const getDisplayName = (fullName) => {
            if (!fullName || fullName.length < 2) return fullName;
            const lastTwo = fullName.slice(-2);
            const matches = lastNameMap.get(lastTwo);
            // 如果對應的後兩字有多人使用，則這些人全部使用全名
            if (matches && matches.length > 1) {
                return fullName;
            }
            // 否則（只有一人使用該後兩字），使用縮寫
            return lastTwo;
        };

        // 預先處理人員分組 ID，用於後續判斷
        const teamIds = people.filter(p => p.team_).map(p => String(p.id)).sort();
        const mobileIds = people.filter(p => p.group_ === "機動").map(p => String(p.id)).sort();
        const isSameSet = (a, b) => a.length === b.length && a.every((val, index) => val === b[index]);

        const formatHHMM = (h, m) => String(h).padStart(2, '0') + String(m).padStart(2, '0');
        const formatTime = (t) => {
            const h = Math.floor(t % 24);
            const m = Math.round((t % 1) * 60);
            return String(h).padStart(2, '0') + ":" + String(m).padStart(2, '0');
        };

        // 1. 依照開始時間排序流程事件
        const sortedEvents = events.sort((a, b) => {
            const aVal = (a.sDay - 1) * 1440 + a.sHour * 60 + a.sMin;
            const bVal = (b.sDay - 1) * 1440 + b.sHour * 60 + b.sMin;
            return aVal - bVal;
        });

        const rows = [];
        let lastDay = null;

        sortedEvents.forEach(ev => {
            // 2. 第一天和第二天之間留一個空白 row
            if (lastDay !== null && ev.sDay !== lastDay) {
                rows.push(["", "", "", "", "", "", ""]);
            }
            lastDay = ev.sDay;

            const startVal = (ev.sDay - 1) * 1440 + ev.sHour * 60 + ev.sMin;
            const endVal = (ev.eDay - 1) * 1440 + ev.eHour * 60 + ev.eMin;
            const duration = endVal - startVal;

            // 3-7. 填充基本欄位
            const col1 = formatHHMM(ev.sHour, ev.sMin) + "\n" + formatHHMM(ev.eHour, ev.eMin);
            const col2 = ev.name;
            const col3 = ev.location || "";
            const col4 = duration.toString();
            const col5 = ev.pic || "";

            // 8. 處理人力安排 (Column 6)
            const eventStart = (ev.sDay - 1) * 24 + ev.sHour + ev.sMin / 60;
            const eventEnd = (ev.eDay - 1) * 24 + ev.eHour + ev.eMin / 60;

            const jobsInEvent = jobs.filter(j => j.start >= eventStart && j.start < eventEnd);
            // e. 排序：開始時間 -> 特定人員優先於空閒人員
            jobsInEvent.sort((a, b) => (a.start - b.start) || (a.isIdleJob - b.isIdleJob));

            const jobStrings = jobsInEvent.map((job, idx) => {
                const isExactMatch = Math.abs(job.start - eventStart) < 0.001 && Math.abs(job.end - eventEnd) < 0.001;
                const timePrefix = isExactMatch ? "" : formatTime(job.start) + " ";
                
                let personnelPart = "";
                if (!job.isIdleJob) {
                    const jobPersonnelIds = (job.personnel || []).map(pe => String(pe.id)).sort();
                    if (teamIds.length > 0 && isSameSet(jobPersonnelIds, teamIds)) {
                        personnelPart = "：各隊機動組"; // f.
                    } else if (mobileIds.length > 0 && isSameSet(jobPersonnelIds, mobileIds)) {
                        personnelPart = "：全體機動組"; // g.
                    } else {
                        personnelPart = "：" + (job.personnel || []).map(pe => {
                            const p = people.find(x => String(x.id) === String(pe.id));
                            const pName = p ? getDisplayName(p.name_) : "未知人員";
                            return pe.note ? `${pName}（${pe.note}）` : pName;
                        }).join("、");
                    }
                }

                const jobNotePart = job.note ? ` （${job.note}）` : "";
                return `${idx + 1}. ${timePrefix}${job.name}${personnelPart}${jobNotePart}`;
            });

            const col6 = jobStrings.join("\n");
            const col7 = ev.soundNotes || ""; // 9. 音控事項

            rows.push([col1, col2, col3, col4, col5, col6, col7]);
        });

        // 新增：在結尾加入課務組成員表格
        // 1. 空五行
        for (let i = 0; i < 5; i++) {
            rows.push([]);
        }

        // 2. 準備課務組成員資料
        const keWuZu = people.filter(p => p.group_ !== '外部');
        const keWuZuGan = keWuZu.filter(p => p.gender_ === '乾').map(p => getDisplayName(p.name_));
        const keWuZuKun = keWuZu.filter(p => p.gender_ === '坤').map(p => getDisplayName(p.name_));

        const ganStr = `乾道：\n${keWuZuGan.join('、')}，共${keWuZuGan.length}人`;
        const kunStr = `坤道：\n${keWuZuKun.join('、')}，共${keWuZuKun.length}人`;
        
        const membersCell = `${ganStr}\n${kunStr}`;

        // 3. 加入新的一行
        rows.push(["【課務組成員】", membersCell]);


        // 生成 CSV 內容並處理轉義與 BOM (確保 Excel 正確讀取 UTF-8)
        const csvContent = rows.map(row => 
            row.map(cell => `"${cell.toString().replace(/"/g, '""')}"`).join(",")
        ).join("\n");

        const blob = new Blob(["\ufeff" + csvContent], { type: 'text/csv;charset=utf-8;' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `schedule_export_${new Date().toISOString().slice(0, 10)}.csv`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);

        /*
            1. 每一 row 為流程列表的一個事件，由先到後排序
            2. 第一天和第二天之間留一個空白 row
            對於每一 row：
            3. 第1個 column 為該事件的開始與結束時間，格式為 "HHMM\nHHMM"
            4. 第2個 column 為該事件的名稱
            5. 第3個 column 為該事件的地點
            6. 第4個 column 為該事件的時長，格式為 "MM"，超過一小時也只顯示分鐘為單位
            7. 第5個 column 為該事件的負責人
            8. 第6個 column 為該事件的人力安排，請參考「工作安排」頁面的工作，將所有「開始時間」落於該事件時間範圍內的工作列入其中。
              a. 每一個工作之間以 \n 分開，為了使 CSV 能正確將其解析為單一儲存格，請用 "" 包覆這個 column
              b. 如果該工作的開始與結束時間恰好與該事件的開始與結束時間相同，使用以下格式：「{從1開始的編號}. {工作名稱}：{人員1（該人員之備註，若有）}、{人員2（該人員之備註，若有）}、... （該工作之備註）」
              c. 如果不滿足以上條件，使用以下格式：「{從1開始的編號}. {HH:MM 該工作的開始時間}{工作名稱}：{人員1(該人員之備註，若有）}、{人員2(該人員之備註，若有）}、... （該工作之備註）」
              d. 如果該工作指派給所有空閒人員，則不輸出冒號以及其後的人員清單
              e. 各工作依照開始時間由先到後排列，同時間則優先列出指派給特定人員的工作，而後才是指派給空閒人員的工作
              f. 如果人員名單恰好等於所有具有小隊的人員，則僅顯示「各隊機動組」
              g. 如果人員名單恰好等於所有的機動組成員，則僅顯示「全體機動組」
            9. 第7個 column 為音控事項  
        */
    };
});
