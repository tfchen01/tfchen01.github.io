const startHour = 6.5;
const endHour = 24 + 18.5;

const availableColors = ['#ff1500', '#ff7300', '#1cc88a', '#36b9cc', '#4e73df',  '#6f42c1']; // 定義可選顏色陣列
const jobPresets = [
    ['協助報到', 2, '若有調整小隊，報到人員需清楚說明；班員要量體溫'],
    ['引導放置行李', 2, ''],
    ['1F 執禮、排拜墊', 0, ''],
    ['引導人員', 2, '1F 佛殿內到 1F 小門（問班員是否會參駕）／1F 小門到電梯／4F 電梯口'],
    ['1F 招待', 2, '引導簽名、給貼紙／引導參駕／噴酒精／引導坐電梯上 4F'],
    ['4F 電梯引導家長', 2, '提供小隊名單；注意電梯一次不要超過 10 人搭乘'],
    ['1F 放音響播音樂', 2, '4 首循環'],
    ['3F 會議室（課本部）集合', 3, ''],
    ['確認實到人數、留宿人數', 2, '分乾坤統計，10 點前回報給操持、香積組'],
    ['統計班員及各組人數', 2, '寫在白版上'],
    ['確認班員行李都從 4F 移到指定位置', 2, ''],
    ['獻供', 0, '獻供人員 X:X 集合'],
    ['傳椅子', 2, '上課隊形，椅子往後一點排'],
    ['排椅子', 2, '上課隊形'],
    ['收椅子', 2, ''],
    ['把 3F 的椅子搬到 4F', 2, ''],
    ['搬講桌恭請點傳師慈悲', 2, ''],
    ['跳營歌', 2, '攝影人員多拍幾張；營歌全程錄影'],
    ['點傳師桌放右後方', 2, ''],
    ['續香', 0, '1F、2F、3F 各一柱香'],
    ['準備寢具', 3, '錫箔墊、睡袋、棉被；不要用方枕頭'],
    ['帶上廁所', 2, ''],
    ['準備早餐', 4, '回報早餐備好時間'],
    ['準備午餐', 4, '準備小湯匙 20 支、白飯用大碗公，讓小隊自己打飯'],
    ['準備晚餐', 4, '小湯匙 20 支'],
    ['確認開飯時間，回報操持', 4, ''],
    ['準備 1F 音響', 4, ''],
    ['拍輔導組大合照', 2, ''],
    ['講師小幫手', 2, ''],
    ['引導小隊睡覺位置', 2, ''],
    ['收寢具', 3, ''],
    ['準備海報、紙張到各隊練習地點', 2, ''],
    ['注意點心進度', 4, ''],
    ['籤筒、發評分表給評審', 2, ''],
    ['準備評審桌', 2, '長小白桌 x2、靠背木椅 x6、點傳師看狀況'],
    ['拿隊呼海報', 2, ''],
    ['點心搬到 4F', 4, '各小隊點心 + 10 位前賢'],
    ['體驗課一協助人員 X:X 課本部集合', 2, ''],
    ['準備體驗課一', 2, ''],
    ['協助體驗課一', 2, ''],
    ['備抹布', 4, ''],
    ['收各隊點心', 4, ''],
    ['搬行李到 2F/3F 走廊', 2, ''],
    ['確認熱水器', 2, ''],
    ['準備洗澡用品', 2, '置衣桶、椅子、水桶、水瓢、肥皂籃、掛勾、浴室門外標示'],
    ['協助洗澡', 2, '傳令／確認廁所外走廊窗戶是否關起來；顧浴室需換拖鞋；同學進去洗澡前，確認水桶裡有熱水；洗澡完幫忙清潔浴室，及檢查物品是否遺漏'],
    ['早香執禮', 0, ''],
    ['晚香執禮', 0, ''],
    ['謝恩執禮', 0, '穿制服'],
    ['排拜墊', 0, '11 排面 x6 排'],
    ['提醒住壇前賢幫忙燒 1F/2F 早／晚香', 0, ''],
    ['洗澡後搬行李', 2, '乾道搬到 3F 佛殿後，坤道搬到感恩堂'],
    ['一開始協助夾餐；每人輪流顧熱湯 5 分鐘', 4, ''],
    ['洗供杯', 0, ''],
    ['叩完頭收寢具及行李', 3, ''],
    ['盥洗位置備熱水', 2, '桶子上註明熱水'],
    ['幫小隊水壺補加熱開水', 2, ''],
    ['播起床音樂', 2, '2F／3F'],
    ['集中寢具', 3, ''],
    ['頒獎', 2, ''],
    ['送早餐到 4F', 4, '包含音控、4F 幫忙的夥伴、4F 前賢'],
    ['早餐送到各小隊', 4, ''],
    ['準備抹布', 4, ''],
    ['提醒活動組到 1F 吃早餐', 4, ''],
    ['備椅子', 2, '共 9 疊'],
    ['整理寢具', 3, ''],
    ['貼地線', 2, ''],
    ['搬椅子到 3F', 2, ''],
    ['發各隊點心在各隊小隊袋', 4, ''],
    ['準備支援大地遊戲', 5, '舊棟 3F 會議室找 XXX'],
    ['支援大地遊戲先用餐', 5, ''],
    ['支援大地遊戲', 5, ''],
    ['策劃組討論獎項分配，收評分表', 2, ''],
    ['4F 備高低台階、藍色椅凳 x40、木頭椅 x13、基金會布條', 2, ''],
    ['畫拍照位置圖', 2, ''],
    ['指揮小隊上台階', 2, ''],
    ['拍照負責人', 2, ''],
    ['前／後排兩側拉基金會布條', 2, ''],
    ['禮物箱修復、分禮物', 2, ''],
    ['準備便當名條', 2, ''],
    ['場地復原內容及人員安排寫在白板', 2, ''],
    ['排藍色椅凳給家長坐', 2, '乾坤各直 3 橫 5'],
    ['巡視廁所、垃圾打包（所有樓層）', 2, ''],
    ['禮物放 4F 茶水間', 2, '心聲迴響前準備好'],
    ['回顧影片 X:X 前給操持看', 2, '可照片影片穿插，時間勿超過 10 分鐘'],
    ['頒獎人員彩排', 2, '備端盤和紅布'],
    ['拿空禮物的人給前賢頒獎', 2, ''],
    ['備便當、水果餅乾', 2, '到 3F 長廊放禮物袋裡面，禮物袋好了再拿去 4F'],
    ['班員行李移到 2F/3F 長廊', 2, ''],
    ['收名牌', 2, '活動組+課務組'],
    ['收小隊牌 x9、輔導臂章 x18', 2, ''],
    ['收小隊袋 x9', 2, '清點後收回課本部'],
    ['場地復原', 2, '']
];
const REGULAR_JOB_OPACITY = 0.7; // 一般工作的透明度
const IDLE_JOB_OPACITY = 0.35;    // 空閒人員工作的透明度
let selectedJobColor = availableColors[2]; // 當前選中的工作顏色，預設為第3個

let allJobs = [];
let allEvents = [];
let sortedPeople = [];
let editingJobId = null;
let hourWidth = 160; // 設定每小時寬度
let displayMode = 'default'; // 'default' 或 'parallel'




class Job {
    constructor(name, start, end, color, isIdleJob, personnel = [], note = '', id = null) {
        this.id = id || 'job_' + Date.now() + Math.random(); // 工作的唯一識別符
        this.name = name;
        this.start = start;
        this.end = end;
        this.color = color;
        this.isIdleJob = isIdleJob;
        this.personnel = personnel; // 只有當 isIdleJob 為 false 時，此列表才會有實際人員資料 {id, note}
        this.note = note;
    }

    toPlainObject() {
        return {
            id: this.id,
            name: this.name,
            start: this.start,
            end: this.end,
            color: this.color,
            isIdleJob: this.isIdleJob,
            personnel: this.personnel,
            note: this.note
        };
    }

    static fromPlainObject(obj) {
        // 相容性處理：如果讀取到舊的 personnelIds (字串陣列)，轉換為新的 personnel 物件陣列
        let personnel = obj.personnel || [];
        if (!personnel.length && obj.personnelIds && Array.isArray(obj.personnelIds)) {
            personnel = obj.personnelIds.map(pid => ({ id: pid, note: '' }));
        }

        return new Job(
            obj.name,
            obj.start,
            obj.end,
            obj.color,
            obj.isIdleJob,
            personnel,
            obj.note || '',
            obj.id
        );
    }
}

function saveAllData() {
    const plainJobs = allJobs.map(j => j.toPlainObject());
    localStorage.setItem('jobs_data', JSON.stringify(plainJobs));
}

function loadAllData() {
    // Load People
    const peopleRaw = localStorage.getItem('people_data');
    sortedPeople = [];
    if (peopleRaw) {
        const people = JSON.parse(peopleRaw);
        const valid_gender = ["乾", "坤"]; // These are for sorting
        const valid_group = ["幹部", "組員", "機動"];
        
        valid_gender.forEach(gender => {
            valid_group.forEach(group => {
                const groupPeople = people.filter(p => p.gender_ === gender && p.group_ === group)
                                          .sort((a, b) => a.order - b.order);
                sortedPeople.push(...groupPeople);
            });
        });
    }

    // Load Jobs
    const jobsRaw = localStorage.getItem('jobs_data');
    if (jobsRaw) {
        allJobs = JSON.parse(jobsRaw).map(j => Job.fromPlainObject(j));
    } else {
        allJobs = [];
    }

    // Load Events
    const eventsRaw = localStorage.getItem('events_data');
    if (eventsRaw) {
        allEvents = JSON.parse(eventsRaw);
    } else {
        allEvents = [];
    }
}

function isOverlapping(interval1, interval2) {
    return interval1[0] < interval2[1] && interval1[1] > interval2[0];
}

function subtractInterval(segment, occupied) {
    const [s1, e1] = segment;
    const [s2, e2] = occupied;
    const result = [];

    const intersectionStart = Math.max(s1, s2);
    const intersectionEnd = Math.min(e1, e2);

    if (intersectionStart >= intersectionEnd) { // No overlap or just touching
        return [segment];
    }
    if (s1 < intersectionStart) result.push([s1, intersectionStart]);
    if (e1 > intersectionEnd) result.push([intersectionEnd, e1]);
    return result;
}

function checkOverlaps(jobData, excludeJobId = null) {
    if (jobData.isIdleJob) return [];

    const overlappingPeopleNames = [];
    const newInterval = [jobData.start, jobData.end];

    jobData.personnel.forEach(pInfo => {
        const personId = String(pInfo.id);
        const person = sortedPeople.find(p => String(p.id) === personId);
        const personName = person ? person.name_ : "未知人員";

        const hasOverlap = allJobs.some(existingJob => {
            if (excludeJobId && existingJob.id === excludeJobId) return false; // 排除掉正在編輯的這項工作本身
            if (existingJob.isIdleJob) return false; // 空閒人員工作不計入衝突檢查

            const isAssigned = existingJob.personnel.some(pe => String(pe.id) === personId);
            if (isAssigned) {
                return isOverlapping(newInterval, [existingJob.start, existingJob.end]);
            }
            return false;
        });

        if (hasOverlap) {
            overlappingPeopleNames.push(personName);
        }
    });

    return overlappingPeopleNames;
}

function updatePersonDropdownContainer() {
    const container = document.getElementById('person_rows_container');
    const hasOpenDropdown = container.querySelector('.person-options:not([hidden])');
    container.classList.toggle('dropdown-open', Boolean(hasOpenDropdown));
}

function togglePersonnelInputs(disable) {
    const personRowsContainer = document.getElementById('person_rows_container');
    const selects = personRowsContainer.querySelectorAll('.input-name');
    const searchInputs = personRowsContainer.querySelectorAll('.person-search');
    const notes = personRowsContainer.querySelectorAll('.input-note');
    const deleteButtons = personRowsContainer.querySelectorAll('.delete-row');
    const addPersonBtn = document.querySelector('.btn-add-person');
    const addAllMobileBtn = document.querySelector('.btn-add-all-mobile');
    const addTeamRelatedBtn = document.querySelector('.btn-add-teamrelated');

    selects.forEach(s => { s.disabled = disable; s.style.backgroundColor = disable ? '#e9ecef' : ''; s.style.cursor = disable ? 'not-allowed' : 'pointer'; });
    searchInputs.forEach(input => {
        input.disabled = disable;
        input.style.backgroundColor = disable ? '#e9ecef' : '';
        input.style.cursor = disable ? 'not-allowed' : 'text';
        if (disable) {
            const options = input.parentElement.querySelector('.person-options');
            options.hidden = true;
            input.setAttribute('aria-expanded', 'false');
        }
    });
    updatePersonDropdownContainer();
    notes.forEach(n => { n.disabled = disable; n.style.backgroundColor = disable ? '#e9ecef' : ''; n.style.cursor = disable ? 'not-allowed' : 'text'; });
    deleteButtons.forEach(btn => { btn.disabled = disable; btn.style.opacity = disable ? '0.6' : '1'; btn.style.cursor = disable ? 'not-allowed' : 'pointer'; });
    if (addPersonBtn) { addPersonBtn.disabled = disable; addPersonBtn.style.opacity = disable ? '0.6' : '1'; addPersonBtn.style.cursor = disable ? 'not-allowed' : 'pointer'; }
    if (addAllMobileBtn) { addAllMobileBtn.disabled = disable; addAllMobileBtn.style.opacity = disable ? '0.6' : '1'; addAllMobileBtn.style.cursor = disable ? 'not-allowed' : 'pointer'; }
    if (addTeamRelatedBtn) { addTeamRelatedBtn.disabled = disable; addTeamRelatedBtn.style.opacity = disable ? '0.6' : '1'; addTeamRelatedBtn.style.cursor = disable ? 'not-allowed' : 'pointer'; }
}

function renderGanttChart() {
    loadAllData();
    resetJobEditor();
    renderChartContent();
}

window.addPersonRow = function(selectedId = '', note = '') {
    const container = document.getElementById('person_rows_container');
    const template = document.getElementById('person-row-template');
    const clone = template.content.cloneNode(true);
    const row = clone.querySelector('.person-row');
    const select = row.querySelector('.input-name');
    const search = row.querySelector('.person-search');
    const options = row.querySelector('.person-options');
    const input = row.querySelector('.input-note');

    const people = sortedPeople.map(person => ({
        person,
        id: String(person.id),
        label: person.team_ ? `${person.name_} (${person.team_})` : person.name_,
        gender: person.gender_
    }));

    people.forEach(({ id, label }) => {
        select.add(new Option(label, id));
    });

    const selectedPerson = people.find(({ id }) => id === String(selectedId));
    if (selectedPerson) {
        select.value = selectedPerson.id;
        search.value = selectedPerson.label;
    }

    const closeOptions = () => {
        options.hidden = true;
        search.setAttribute('aria-expanded', 'false');
        updatePersonDropdownContainer();
    };

    const choosePerson = ({ id, label }) => {
        select.value = id;
        search.value = label;
        closeOptions();
    };

    const renderOptions = () => {
        const query = search.value.trim().toLocaleLowerCase();
        const matches = people.filter(({ label }) => label.toLocaleLowerCase().includes(query));
        options.innerHTML = '';

        if (!matches.length) {
            const emptyMessage = document.createElement('div');
            emptyMessage.className = 'person-options-empty';
            emptyMessage.textContent = '沒有符合的人員';
            options.appendChild(emptyMessage);
        } else {
            let lastGender = null;
            matches.forEach(candidate => {
                if (lastGender && candidate.gender !== lastGender) {
                    const divider = document.createElement('div');
                    divider.className = 'person-option-divider';
                    divider.setAttribute('aria-hidden', 'true');
                    divider.textContent = '------------------------------------';
                    options.appendChild(divider);
                }

                const option = document.createElement('button');
                option.type = 'button';
                option.className = 'person-option';
                option.setAttribute('role', 'option');
                option.textContent = candidate.label;
                option.addEventListener('mousedown', event => event.preventDefault());
                option.addEventListener('click', () => choosePerson(candidate));
                options.appendChild(option);
                lastGender = candidate.gender;
            });
        }

        options.hidden = false;
        search.setAttribute('aria-expanded', 'true');
        updatePersonDropdownContainer();
        return matches;
    };

    search.addEventListener('focus', () => {
        if (select.value) search.select();
        renderOptions();
    });
    search.addEventListener('input', () => {
        select.value = '';
        renderOptions();
    });
    search.addEventListener('keydown', event => {
        if (event.key === 'Enter') {
            event.preventDefault();
            const matches = renderOptions();
            if (matches.length) choosePerson(matches[0]);
        } else if (event.key === 'Escape') {
            closeOptions();
        }
    });
    search.addEventListener('blur', () => {
        window.setTimeout(() => {
            if (!row.contains(document.activeElement)) closeOptions();
        }, 0);
    });

    input.value = note;
    container.appendChild(clone);
    updatePersonDropdownContainer();
};

window.addAllMobile = function() {
    const container = document.getElementById('person_rows_container');
    // 取得目前已經在編輯器清單中的人員 ID
    const currentIds = Array.from(container.querySelectorAll('.input-name'))
                            .map(select => select.value);

    // 遍歷所有人員，找出屬於「機動」組且不在目前清單中的人
    sortedPeople.forEach(p => {
        if (p.group_ === "機動" && !currentIds.includes(String(p.id))) {
            addPersonRow(p.id);
        }
    });
};

window.addTeamRelated = function() {
    const container = document.getElementById('person_rows_container');
    // 取得目前已經在編輯器清單中的人員 ID
    const currentIds = Array.from(container.querySelectorAll('.input-name'))
                            .map(select => select.value);

    // 遍歷所有人員，找出有分配小隊且不在目前清單中的人
    sortedPeople.forEach(p => {
        if (p.team_ && !currentIds.includes(String(p.id))) {
            addPersonRow(p.id);
        }
    });
};

function getFormData() {
    const jobName = document.getElementById('new_job_name').value;
    const startDay = parseInt(document.getElementById('new_job_start_day').value);
    const startHour = parseInt(document.getElementById('new_job_start_hour').value);
    const startMinute = parseInt(document.getElementById('new_job_start_minute').value);
    const endDay = parseInt(document.getElementById('new_job_end_day').value);
    const endHour = parseInt(document.getElementById('new_job_end_hour').value);
    const endMinute = parseInt(document.getElementById('new_job_end_minute').value);
    const note = document.getElementById('job_common_note').value;
    const isIdleJob = document.getElementById('apply_to_idle_checkbox').checked;

    if (!jobName || isNaN(startDay) || isNaN(startHour) || isNaN(startMinute) ||
        isNaN(endDay) || isNaN(endHour) || isNaN(endMinute)) {
        alert('請輸入完整資訊');
        return null;
    }

    if (startHour < 0 || startHour > 24 || endHour < 0 || endHour > 24 ||
        startMinute < 0 || startMinute > 60 || endMinute < 0 || endMinute > 60) {
        alert('時間輸入範圍不正確 (日:1-2, 時:0-24, 分:0-60)');
        return null;
    }

    let start = (startDay - 1) * 24 + startHour + startMinute / 60;
    let end = (endDay - 1) * 24 + endHour + endMinute / 60;

    if (start >= end) { 
        alert('結束時間必須晚於開始時間');
        return null; 
    }

    const personnel = [];
    if (!isIdleJob) {
        const rows = document.querySelectorAll('#person_rows_container .person-row');
        rows.forEach(row => {
            const id = row.querySelector('.input-name').value;
            const pNote = row.querySelector('.input-note').value;
            if (id) personnel.push({ id: id, note: pNote });
        });
        if (personnel.length === 0) {
            alert('請選擇至少一位人員');
            return null;
        }
    }

    return {
        name: jobName,
        start,
        end,
        color: selectedJobColor,
        isIdleJob,
        personnel,
        note
    };
}

window.confirmAddJob = function() {
    if (editingJobId !== null) return;
    
    const data = getFormData();
    if (!data) return;

    const overlaps = checkOverlaps(data);
    if (overlaps.length > 0) {
        alert(`警告：${overlaps.join('、')}具有重疊的工作時間`);
    }

    const newJob = new Job(
        data.name, data.start, data.end, data.color, 
        data.isIdleJob, data.personnel, data.note
    );
    
    allJobs.push(newJob);
    saveAllData();
    renderChartContent();
    resetJobEditor();
};

window.confirmEditJob = function() {
    if (editingJobId === null) return;

    const data = getFormData();
    if (!data) return;

    const overlaps = checkOverlaps(data, editingJobId);
    if (overlaps.length > 0) {
        alert(`警告：${overlaps.join('、')}具有重疊的工作時間`);
    }

    const jobIndex = allJobs.findIndex(j => j.id === editingJobId);
    if (jobIndex === -1) {
        alert('找不到該工作');
        return;
    }

    const job = allJobs[jobIndex];
    job.name = data.name;
    job.start = data.start;
    job.end = data.end;
    job.color = data.color;
    job.isIdleJob = data.isIdleJob;
    job.personnel = data.personnel;
    job.note = data.note;

    saveAllData();
    renderChartContent();
    resetJobEditor();
};

window.deleteJob = function() {
    if (editingJobId === null) return;
    
    const job = allJobs.find(j => j.id === editingJobId);
    if (job && confirm(`確定要刪除「${job.name}」嗎？`)) {
        allJobs = allJobs.filter(j => j.id !== editingJobId);
        saveAllData();
        renderChartContent();
        resetJobEditor();
    }
};

function renderChartContent() {
    const container = document.getElementById('gantt-chart-view');
    if (!container) return;

    // 儲存目前的捲動位置，避免重新渲染時畫面跳回左上角
    const oldChart = container.querySelector('.gantt-chart');
    let savedScrollLeft = 0;
    let savedScrollTop = 0;
    if (oldChart) {
        savedScrollLeft = oldChart.scrollLeft;
        savedScrollTop = oldChart.scrollTop;
    }

    container.innerHTML = '';

    const formatTime = (t) => {
        const h = Math.floor(t) % 24;
        const m = Math.round((t % 1) * 60).toString().padStart(2, '0'); // 分鐘顯示 0-59
        return `${h}:${m}`;
    };
    
    const totalHours = endHour - startHour;
    const timelineWidth = totalHours * hourWidth;

    const chart = document.createElement('div');
    chart.className = 'gantt-chart';

    // 建立標頭
    const header = document.createElement('div');
    header.className = 'gantt-row gantt-header';

    const headerLabelCol = document.createElement('div');
    headerLabelCol.className = 'gantt-label-col';
    headerLabelCol.appendChild(document.getElementById('zoom-controls-template').content.cloneNode(true));

    const timelineHeader = document.createElement('div');
    timelineHeader.className = 'gantt-timeline-col';
    timelineHeader.style.width = timelineWidth + 'px';
    timelineHeader.style.flex = '0 0 auto';

    const day1End = Math.min(24, endHour);
    const day2Start = Math.max(24, startHour);

    if (day1End > startHour) {
        const day1Label = document.createElement('div');
        day1Label.className = 'gantt-day-label gantt-day-label-1';
        day1Label.innerHTML = '<span>第一天</span>';
        day1Label.style.left = '0%';
        day1Label.style.width = ((day1End - startHour) / totalHours * 100) + '%';
        timelineHeader.appendChild(day1Label);
    }

    if (endHour > day2Start) {
        const day2Label = document.createElement('div');
        day2Label.className = 'gantt-day-label gantt-day-label-2';
        day2Label.innerHTML = '<span>第二天</span>';
        day2Label.style.left = ((day2Start - startHour) / totalHours * 100) + '%';
        day2Label.style.width = ((endHour - day2Start) / totalHours * 100) + '%';
        timelineHeader.appendChild(day2Label);
    }

    for (let i = startHour + 0.5; i <= endHour; i += 1) { // 包含最後一個刻度
        const tick = document.createElement('div');
        tick.className = 'gantt-tick';
        tick.style.left = ((i - startHour) / totalHours * 100) + '%'; 
        tick.innerText = (i % 24);
        timelineHeader.appendChild(tick);
    }

    // 渲染流程事件到表頭
    allEvents.forEach(ev => {
        const evStart = (ev.sDay - 1) * 24 + ev.sHour + ev.sMin / 60;
        const evEnd = (ev.eDay - 1) * 24 + ev.eHour + ev.eMin / 60;

        if (evEnd > startHour && evStart < endHour) {
            const displayStart = Math.max(evStart, startHour);
            const displayEnd = Math.min(evEnd, endHour);

            const evDiv = document.createElement('div');
            evDiv.className = 'gantt-event';
            evDiv.style.left = ((displayStart - startHour) / totalHours * 100) + '%';
            evDiv.style.width = ((displayEnd - displayStart) / totalHours * 100) + '%';
            evDiv.innerText = ev.name;
            evDiv.title = `${ev.name} | ${formatTime(evStart)} - ${formatTime(evEnd)}`; // 懸停顯示完整名稱
            timelineHeader.appendChild(evDiv);
        }
    });

    header.appendChild(headerLabelCol);
    header.appendChild(timelineHeader);
    chart.appendChild(header);

    sortedPeople.forEach(p => {
        const row = document.createElement('div');
        row.className = 'gantt-row';
        const bgColor = p.gender_ === '乾' ? '#e3f2fd' : (p.gender_ === '坤' ? '#fce4ec' : 'inherit');
        
        const personLabelCol = document.createElement('div');
        personLabelCol.className = 'gantt-label-col';
        personLabelCol.style.backgroundColor = bgColor;
        personLabelCol.style.display = 'flex';
        personLabelCol.style.justifyContent = 'center';
        personLabelCol.style.alignItems = 'center';
        const labelClone = document.getElementById('person-label-template').content.cloneNode(true);
        labelClone.querySelector('.person-name').innerText = p.name_;
        labelClone.querySelector('.person-team').innerText = p.team_ ? `(${p.team_})` : '';
        personLabelCol.appendChild(labelClone);
        row.appendChild(personLabelCol);

        const timeline = document.createElement('div');
        timeline.className = 'gantt-timeline-col';
        timeline.style.width = timelineWidth + 'px';
        timeline.style.flex = '0 0 auto';

        const barsToDraw = [];

        // 1. 收集一般工作 (Real Jobs)
        const personRealJobs = allJobs.filter(j => !j.isIdleJob && Array.isArray(j.personnel) && j.personnel.some(pe => String(pe.id) === String(p.id)));
        const occupiedIntervals = [];

        personRealJobs.forEach(job => {
            occupiedIntervals.push([job.start, job.end]);
            const pEntry = job.personnel.find(pe => String(pe.id) === String(p.id));
            const pNote = pEntry ? pEntry.note : '';
            const displayNote = [job.note, pNote].filter(Boolean).join(' | ');

            barsToDraw.push({
                start: job.start,
                end: job.end,
                color: job.color,
                opacity: REGULAR_JOB_OPACITY,
                className: 'gantt-bar',
                title: `${job.name} | ${formatTime(job.start)} - ${formatTime(job.end)}`,
                note: displayNote || '',
                onClick: (event) => { event.stopPropagation(); editJob(job.id); }
            });
        });

        // 2. 收集空閒工作 (Idle Jobs)
        const idleJobs = allJobs.filter(j => j.isIdleJob);
        idleJobs.forEach(job => {
            let segments = [[job.start, job.end]];
            occupiedIntervals.forEach(occupied => {
                let nextIdleSegments = []; 
                segments.forEach(seg => {
                    nextIdleSegments.push(...subtractInterval(seg, occupied));
                });
                segments = nextIdleSegments;
            });

            segments.forEach(seg => {
                if (seg[0] < seg[1]) {
                    barsToDraw.push({
                        start: seg[0],
                        end: seg[1],
                        color: job.color,
                        opacity: IDLE_JOB_OPACITY,
                        className: 'gantt-bar idle-segment-bar',
                        title: `${job.name} (空閒) | ${formatTime(seg[0])} - ${formatTime(seg[1])}`,
                        note: job.note || '',
                        onClick: (event) => { event.stopPropagation(); editJob(job.id); }
                    });
                }
            });
        });

        // 3. 計算佈局 (Lanes)
        let numLanes = 1;
        if (displayMode === 'parallel') {
            barsToDraw.sort((a, b) => a.start - b.start);
            const lanes = []; // 儲存每一層最後一個工作的結束時間
            barsToDraw.forEach(bar => {
                let laneIndex = 0;
                while (lanes[laneIndex] !== undefined && lanes[laneIndex] > bar.start + 0.0001) {
                    laneIndex++;
                }
                bar.lane = laneIndex;
                lanes[laneIndex] = bar.end;
                if (laneIndex + 1 > numLanes) numLanes = laneIndex + 1;
            });
        }

        // 調整行高
        const rowHeight = displayMode === 'parallel' ? (numLanes * 40 + 8) : 40;
        row.style.height = rowHeight + 'px';
        const border_color = displayMode === 'parallel' ? '#d4d1d1' : '#eee';
        row.style.borderBottom = '1px solid ' + border_color;

        // 4. 渲染工作條
        barsToDraw.forEach(barData => {
            const bar = document.createElement('div');
            bar.className = barData.className;
            bar.style.left = ((barData.start - startHour) / totalHours * 100) + '%';
            bar.style.width = ((barData.end - barData.start) / totalHours * 100) + '%';
            bar.style.backgroundColor = barData.color;
            bar.style.opacity = barData.opacity;

            if (displayMode === 'parallel') {
                bar.style.top = (4 + barData.lane * 40) + 'px';
                bar.style.height = '40px';
                bar.style.bottom = 'auto';
            } else {
                bar.style.top = '1px';
                bar.style.bottom = '1px';
                bar.style.height = '40px';
            }
            
            const barContent = document.getElementById('gantt-bar-template').content.cloneNode(true);
            barContent.querySelector('.bar-title').innerText = barData.title;
            barContent.querySelector('.bar-note').innerText = barData.note;
            bar.appendChild(barContent);
            bar.title = barData.title;
            bar.onclick = barData.onClick;
            timeline.appendChild(bar);
        });

        row.appendChild(timeline);
        chart.appendChild(row);
    });

    container.appendChild(chart);

    // 恢復捲動位置
    chart.scrollLeft = savedScrollLeft;
    chart.scrollTop = savedScrollTop;
}

function floatToDayHourMinute(floatTime) {
    const totalHours = floatTime;
    const day = Math.floor(totalHours / 24) + 1; // +1 因為第一天是 0-23.99 小時
    const remainingHours = totalHours % 24;
    const hour = Math.floor(remainingHours);
    const minute = Math.round((remainingHours - hour) * 60);
    return { day, hour, minute };
}

window.editJob = function(jobId) {
    const job = allJobs.find(j => j.id === jobId);
    if (!job) return;

    editingJobId = jobId;

    document.getElementById('new_job_name').value = job.name;
    document.getElementById('job_common_note').value = job.note;
    selectedJobColor = job.color;
    renderColorPicker();

    const start = floatToDayHourMinute(job.start);
    document.getElementById('new_job_start_day').value = start.day;
    document.getElementById('new_job_start_hour').value = start.hour;
    document.getElementById('new_job_start_minute').value = start.minute;

    const end = floatToDayHourMinute(job.end);
    document.getElementById('new_job_end_day').value = end.day;
    document.getElementById('new_job_end_hour').value = end.hour;
    document.getElementById('new_job_end_minute').value = end.minute;

    const applyToIdleCheckbox = document.getElementById('apply_to_idle_checkbox');
    applyToIdleCheckbox.checked = job.isIdleJob;

    const container = document.getElementById('person_rows_container');
    container.innerHTML = '';
    
    if (!job.isIdleJob) {
        job.personnel.forEach(pe => {
            addPersonRow(pe.id, pe.note);
        });
        if (job.personnel.length === 0) {
            addPersonRow();
        }
    } else {
        addPersonRow(); // Add one disabled row just for visuals
    }
    togglePersonnelInputs(job.isIdleJob);

    const confirmButton = document.getElementById('confirm_job_button');
    confirmButton.innerText = '確認修改'; // 編輯模式下統一顯示「確認修改」
    confirmButton.onclick = confirmEditJob; // 綁定到修改函數
    confirmButton.classList.add('btn-edit'); // 添加編輯模式的樣式
    confirmButton.classList.remove('btn-add'); // 移除新增模式的樣式

    const deleteButton = document.getElementById('delete_job_button');
    if (deleteButton) {
        deleteButton.style.display = 'block'; // 顯示刪除按鈕
        deleteButton.onclick = deleteJob; // 綁定刪除函數
    }

    const copyButton = document.getElementById('copy_job_button');
    if (copyButton) {
        copyButton.style.display = 'block';
        copyButton.onclick = copyJob;
    }
};

window.copyJob = function() {
    if (editingJobId === null) return;

    editingJobId = null;

    const confirmButton = document.getElementById('confirm_job_button');
    confirmButton.innerText = '確認新增';
    confirmButton.onclick = confirmAddJob;
    confirmButton.classList.add('btn-add');
    confirmButton.classList.remove('btn-edit');

    const deleteButton = document.getElementById('delete_job_button');
    if (deleteButton) {
        deleteButton.style.display = 'none';
        deleteButton.onclick = null;
    }

    const copyButton = document.getElementById('copy_job_button');
    if (copyButton) {
        copyButton.style.display = 'none';
        copyButton.onclick = null;
    }
};

window.resetJobEditor = function() {
    editingJobId = null;

    document.getElementById('new_job_name').value = '';
    /*
    document.getElementById('new_job_start_day').value = '1';
    document.getElementById('new_job_start_hour').value = '8';
    document.getElementById('new_job_start_minute').value = '0';
    document.getElementById('new_job_end_day').value = '1';
    document.getElementById('new_job_end_hour').value = '10';
    document.getElementById('new_job_end_minute').value = '0';
    */

    const noteInput = document.getElementById('job_common_note');
    if (noteInput) noteInput.value = '';

    document.getElementById('person_rows_container').innerHTML = '';
    addPersonRow(); // 總是添加一個預設的人員行

    selectedJobColor = availableColors[2];
    renderColorPicker();

    const confirmButton = document.getElementById('confirm_job_button');
    confirmButton.innerText = '確認新增';
    confirmButton.onclick = confirmAddJob; // 綁定回新增函數
    confirmButton.classList.add('btn-add'); // 添加新增模式的樣式
    confirmButton.classList.remove('btn-edit'); // 移除編輯模式的樣式

    const deleteButton = document.getElementById('delete_job_button');
    if (deleteButton) {
        deleteButton.style.display = 'none'; // 隱藏刪除按鈕
        deleteButton.onclick = null; // 清除綁定的函數
    }

    const copyButton = document.getElementById('copy_job_button');
    if (copyButton) {
        copyButton.style.display = 'none';
        copyButton.onclick = null;
    }

    const applyToIdleCheckbox = document.getElementById('apply_to_idle_checkbox');
    if (applyToIdleCheckbox) {
        applyToIdleCheckbox.checked = false; // 取消勾選
        applyToIdleCheckbox.disabled = false; // 啟用勾選框本身
        togglePersonnelInputs(false); // 確保人員選擇器、新增人員按鈕和備註輸入框是啟用的
    }
};

function renderColorPicker() {
    const pickerContainer = document.getElementById('job_color_picker');
    if (!pickerContainer) return;

    pickerContainer.innerHTML = ''; // 清空之前的顏色圈

    availableColors.forEach(color => {
        const colorCircle = document.createElement('div');
        colorCircle.className = 'color-circle';
        colorCircle.style.backgroundColor = color;
        const colorIndex = availableColors.indexOf(color);
        colorCircle.title = ['壇務', '', '一般事務', '寢具', '用餐', '支援'][colorIndex];
        colorCircle.setAttribute('aria-label', colorCircle.title);
        if (color === selectedJobColor) {
            colorCircle.classList.add('selected');
        }
        colorCircle.onclick = () => {
            selectedJobColor = color;
            renderColorPicker(); // 重新渲染以更新選中狀態
        };
        pickerContainer.appendChild(colorCircle);
    });
}

function renderJobNameOptions() {
    const input = document.getElementById('new_job_name');
    const options = document.getElementById('job_name_options');
    if (!input || !options) return;

    const query = input.value.toLocaleLowerCase().replace(/\s/g, '');
    const matches = jobPresets.filter(([name]) =>
        name.toLocaleLowerCase().replace(/\s/g, '').includes(query)
    );

    options.innerHTML = '';
    if (matches.length === 0) {
        const emptyMessage = document.createElement('div');
        emptyMessage.className = 'job-name-options-empty';
        emptyMessage.textContent = '沒有符合的預設工作，可直接使用自訂名稱';
        options.appendChild(emptyMessage);
    } else {
        matches.forEach(([name, colorIndex, note]) => {
            const option = document.createElement('button');
            option.type = 'button';
            option.className = 'job-name-option';
            option.setAttribute('role', 'option');

            const title = document.createElement('span');
            title.textContent = name;
            option.appendChild(title);
            if (note) {
                const noteText = document.createElement('span');
                noteText.className = 'job-name-option-note';
                noteText.textContent = note;
                option.appendChild(noteText);
            }

            option.addEventListener('mousedown', event => event.preventDefault());
            option.addEventListener('click', () => {
                input.value = name;
                selectedJobColor = availableColors[colorIndex];
                document.getElementById('job_common_note').value = note;
                renderColorPicker();
                options.hidden = true;
                input.setAttribute('aria-expanded', 'false');
            });
            options.appendChild(option);
        });
    }

    options.hidden = false;
    input.setAttribute('aria-expanded', 'true');
}

document.addEventListener("DOMContentLoaded", () => {
    renderGanttChart();

    const jobNameInput = document.getElementById('new_job_name');
    const jobNameOptions = document.getElementById('job_name_options');
    jobNameInput.addEventListener('focus', renderJobNameOptions);
    jobNameInput.addEventListener('input', renderJobNameOptions);
    jobNameInput.addEventListener('keydown', event => {
        if (event.key === 'Escape') {
            jobNameOptions.hidden = true;
            jobNameInput.setAttribute('aria-expanded', 'false');
        } else if (event.key === 'ArrowDown' && !jobNameOptions.hidden) {
            const firstOption = jobNameOptions.querySelector('.job-name-option');
            if (firstOption) {
                event.preventDefault();
                firstOption.focus();
            }
        }
    });
    jobNameInput.addEventListener('blur', event => {
        if (jobNameOptions.contains(event.relatedTarget)) return;
        jobNameOptions.hidden = true;
        jobNameInput.setAttribute('aria-expanded', 'false');
    });
    
    document.getElementById('apply_to_idle_checkbox').addEventListener('change', (event) => {
        togglePersonnelInputs(event.target.checked); // 應用禁用狀態
    });

    document.getElementById('busy-stats-mobile-only').addEventListener('change', () => {
        window.showBusyStats();
    });
});

window.changeZoom = function(delta) {
    // 調整寬度並限制最小/最大範圍
    hourWidth = Math.max(40, Math.min(800, hourWidth + delta));
    renderChartContent();
};

window.changeDisplayMode = function() {
    displayMode = (displayMode === 'default') ? 'parallel' : 'default';
    renderChartContent();
};

window.showBusyStats = function() {
    const statsRangeStart = 7.0; // 第一天 07:00
    const statsRangeEnd = 42.0;  // 第二天 18:00 (24 + 18)
    const totalDuration = statsRangeEnd - statsRangeStart;
    const mobileOnly = document.getElementById('busy-stats-mobile-only').checked;

    const stats = sortedPeople
        .filter(person => !mobileOnly || person.group_ === '機動')
        .map(person => {
            const personId = String(person.id);
            const intervals = [];

            allJobs.forEach(job => {
                // 只計算非空閒人員工作 (Real Jobs)
                if (!job.isIdleJob && job.personnel.some(p => String(p.id) === personId)) {
                    const overlapStart = Math.max(job.start, statsRangeStart);
                    const overlapEnd = Math.min(job.end, statsRangeEnd);
                    if (overlapStart < overlapEnd) {
                        intervals.push([overlapStart, overlapEnd]);
                    }
                }
            });

            let busyHours = 0;
            if (intervals.length > 0) {
                // 1. 依開始時間排序
                intervals.sort((a, b) => a[0] - b[0]);
                
                // 2. 合併重疊區間
                const merged = [intervals[0]];
                for (let i = 1; i < intervals.length; i++) {
                    const last = merged[merged.length - 1];
                    if (intervals[i][0] <= last[1]) {
                        // 有重疊，更新結束時間
                        last[1] = Math.max(last[1], intervals[i][1]);
                    } else {
                        // 無重疊，新增區間
                        merged.push(intervals[i]);
                    }
                }
                // 3. 計算合併後的不重疊總時數
                busyHours = merged.reduce((sum, inv) => sum + (inv[1] - inv[0]), 0);
            }

            const percentage = (busyHours / totalDuration) * 100;
            return {
                name: person.name_,
                team: person.team_,
                gender: person.gender_,
                percentage: percentage
            };
        });

    // 排序：低到高
    stats.sort((a, b) => a.percentage - b.percentage);

    const listContainer = document.getElementById('busy-stats-list');
    listContainer.innerHTML = '';

    stats.forEach(item => {
        const div = document.createElement('div');
        div.className = 'busy-item';

        // 計算顏色：從綠色 (Hue 120) 到紅色 (Hue 0)
        const hue = 120 * (1 - Math.min(100, item.percentage) / 100);
        const color = `hsl(${hue}, 90%, 45%)`;

        const nameColor = item.gender === '乾' ? '#31a3ff' : (item.gender === '坤' ? '#f43e7d' : 'inherit');
        div.innerHTML = `
            <div style="width: 75px; display: flex; flex-direction: column;">
                <span style="font-weight:bold; color: ${nameColor};">${item.name}</span>
            </div>
            <div class="busy-bar-container">
                <div class="busy-bar-fill" style="width: ${Math.min(100, item.percentage)}%; background-color: ${color};"></div>
            </div>
            <div style="width: 50px; text-align: right; font-weight: bold; color: ${color};">${item.percentage.toFixed(1)}%</div>
        `;
        listContainer.appendChild(div);
    });

    document.getElementById('busy-stats-modal').style.display = 'flex';
};

window.closeBusyStats = function() {
    document.getElementById('busy-stats-modal').style.display = 'none';
};