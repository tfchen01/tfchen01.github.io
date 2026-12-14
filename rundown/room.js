// 全域變數：房間設定
const ROOM_CONFIG = {
    "乾": { "301": 2, "302": 2, "303": 3, "304": 9, "3F 地舖": Infinity },
    "坤": { "201": 3, "202": 2, "203": 2, "204": 5, "2F 地舖": Infinity }
};

let allPeople = [];
let roomAssignments = { 0: {}, 1: {} }; // { 0: {personId: roomId}, 1: {personId: roomId} }
let currentDay = 0; // 0 for Friday, 1 for Saturday
let draggedPersonId = null;

document.addEventListener("DOMContentLoaded", () => {
    loadData();
    renderPage();
});

function loadData() {
    const peopleData = localStorage.getItem('people_data');
    if (peopleData) {
        allPeople = JSON.parse(peopleData);
    }

    const assignmentData = localStorage.getItem('room_assignments');
    if (assignmentData) {
        roomAssignments = JSON.parse(assignmentData);
    } else {
        // 初始化 roomAssignments
        roomAssignments = { 0: {}, 1: {} };
    }

    for (const day of [0, 1]) {
        roomAssignments[day] = roomAssignments[day] || {};
        Object.keys(roomAssignments[day]).forEach(personId => {
            const person = allPeople.find(p => String(p.id) === personId);
            if (!person || !person[`stay_d${day}_`]) {
                delete roomAssignments[day][personId];
            }
        });
    }
    saveData();
}

function saveData() {
    localStorage.setItem('room_assignments', JSON.stringify(roomAssignments));
}

function switchDay(day) {
    currentDay = day;
    document.getElementById('btn_day0').classList.toggle('active', day === 0);
    document.getElementById('btn_day1').classList.toggle('active', day === 1);
    
    const copyBtn = document.getElementById('copy_btn');
    copyBtn.innerText = day === 0 ? '從週六複製' : '從週五複製';

    renderPage();
}

function renderPage() {
    // 清空容器
    document.getElementById('unassigned_乾').innerHTML = '';
    document.getElementById('unassigned_坤').innerHTML = '';
    document.getElementById('rooms_乾').innerHTML = '';
    document.getElementById('rooms_坤').innerHTML = '';

    const peopleStayingToday = allPeople.filter(p => p[`stay_d${currentDay}_`]);

    // 渲染房間
    for (const gender of ['乾', '坤']) {
        const roomsContainer = document.getElementById(`rooms_${gender}`);
        for (const roomId in ROOM_CONFIG[gender]) {
            const roomBox = document.createElement('div');
            roomBox.className = 'room-box';
            roomBox.dataset.roomId = roomId;
            roomBox.dataset.gender = gender;
            roomBox.ondragover = allowDrop;
            roomBox.ondrop = dropToRoom;
            
            const capacity = ROOM_CONFIG[gender][roomId];
            const capacityLabel = Number.isFinite(capacity) ? ` / ${capacity})` : '';
            roomBox.innerHTML = `<div class="room-box-header">${roomId} (0${capacityLabel})</div>`;
            roomsContainer.appendChild(roomBox);
        }
    }

    // 渲染人員
    peopleStayingToday.forEach(person => {
        const personCard = createPersonCard(person);
        const assignedRoomId = roomAssignments[currentDay][person.id];

        if (assignedRoomId) {
            const roomBox = document.querySelector(`.room-box[data-room-id='${assignedRoomId}']`);
            if (roomBox) {
                roomBox.appendChild(personCard);
            } else { // 如果房間不存在，則放到未分配區
                document.getElementById(`unassigned_${person.gender_}`).appendChild(personCard);
            }
        } else {
            document.getElementById(`unassigned_${person.gender_}`).appendChild(personCard);
        }
    });

    updateRoomCounts();
    checkWarnings();
}

function createPersonCard(person) {
    const card = document.createElement('div');
    card.id = `person-${person.id}`;
    card.className = 'person-card';
    card.draggable = true;
    card.dataset.personId = person.id;

    let stayInfo = [];
    if (person.stay_d0_) stayInfo.push('週五');
    if (person.stay_d1_) stayInfo.push('週六');

    card.innerHTML = `
        <div>${person.name_}</div>
        <div class="stay-info">${stayInfo.join(' & ')}</div>
    `;

    card.ondragstart = (event) => {
        draggedPersonId = person.id;
        event.dataTransfer.setData("text/plain", person.id);
        setTimeout(() => card.classList.add('dragging'), 0);
    };
    card.ondragend = () => {
        card.classList.remove('dragging');
        draggedPersonId = null;
    };
    return card;
}

function allowDrop(event) {
    event.preventDefault();
}

function dropToRoom(event) {
    event.preventDefault();
    const personId = draggedPersonId;
    const person = allPeople.find(p => p.id == personId);
    const targetRoomBox = event.target.closest('.room-box');

    if (!person || !targetRoomBox) return;

    // 檢查性別是否匹配
    if (person.gender_ !== targetRoomBox.dataset.gender) {
        alert('性別不符，無法分配至此房間！');
        return;
    }

    const roomId = targetRoomBox.dataset.roomId;
    roomAssignments[currentDay][personId] = roomId;
    
    const personCard = document.getElementById(`person-${personId}`);
    targetRoomBox.appendChild(personCard);
    
    saveData();
    updateRoomCounts();
    checkWarnings();
}

function dropToUnassigned(event, gender) {
    event.preventDefault();
    const personId = draggedPersonId;
    const person = allPeople.find(p => p.id == personId);

    if (!person || person.gender_ !== gender) return;

    delete roomAssignments[currentDay][personId];
    
    const personCard = document.getElementById(`person-${personId}`);
    document.getElementById(`unassigned_${gender}`).appendChild(personCard);

    saveData();
    updateRoomCounts();
    checkWarnings();
}

function updateRoomCounts() {
    document.querySelectorAll('.room-box').forEach(roomBox => {
        const count = roomBox.querySelectorAll('.person-card').length;
        const roomId = roomBox.dataset.roomId;
        const gender = roomBox.dataset.gender;
        const capacity = ROOM_CONFIG[gender][roomId];
        const header = roomBox.querySelector('.room-box-header');
        const capacityLabel = Number.isFinite(capacity) ? ` / ${capacity})` : '';
        header.innerText = `${roomId} (${count}${capacityLabel})`;
        header.style.color = count > capacity ? '#e74a3b' : '#5a5c69';
    });
}

function checkWarnings() {
    const warningArea = document.getElementById('warning_area');
    const warnings = [];
    const unassignedDay0 = [];
    const unassignedDay1 = [];

    // 1. & 2. 檢查週五、週六房間是否超員
    for (const day of [0, 1]) {
        const dayStr = day === 0 ? '週五' : '週六';
        const roomOccupancy = {}; // { roomId: count }

        // 只計算當天仍勾選住宿的人員，忽略過期的房間分配
        allPeople.forEach(person => {
            const roomId = roomAssignments[day][person.id];
            if (person[`stay_d${day}_`] && roomId) {
                roomOccupancy[roomId] = (roomOccupancy[roomId] || 0) + 1;
            }
        });

        for (const gender of ['乾', '坤']) {
            for (const roomId in ROOM_CONFIG[gender] || {}) {
                const count = roomOccupancy[roomId] || 0;
                const capacity = ROOM_CONFIG[gender][roomId];
                if (count > capacity) {
                    warnings.push(`<div class="warning-msg red">警告：${dayStr} ${roomId} 房人數超出限制 (${count}/${capacity}) </div>`);
                }
            }
        }
    }

    // 3. & 4. & 5. 檢查所有人員的住宿狀態
    allPeople.forEach(person => {
        // 檢查是否未安排住宿
        if (person.stay_d0_ && !roomAssignments[0][person.id]) {
            unassignedDay0.push(person.name_);
        }
        if (person.stay_d1_ && !roomAssignments[1][person.id]) {
            unassignedDay1.push(person.name_);
        }

        // 檢查是否需要移動房間
        if (person.stay_d0_ && person.stay_d1_) {
            const roomDay0 = roomAssignments[0][person.id];
            const roomDay1 = roomAssignments[1][person.id];
            if (roomDay0 && roomDay1 && roomDay0 !== roomDay1) {
                warnings.push(`<div class="warning-msg orange">警告：${person.name_} 需要移動房間 (週五：${roomDay0}, 週六：${roomDay1})</div>`);
            }
        }
    });

    // 將未安排住宿的警告加入主列表
    if (unassignedDay0.length > 0) {
        warnings.unshift(`<div class="warning-msg red">警告：${unassignedDay0.join('、')} 週五尚未安排住宿</div>`);
    }
    if (unassignedDay1.length > 0) {
        warnings.unshift(`<div class="warning-msg red">警告：${unassignedDay1.join('、')} 週六尚未安排住宿</div>`);
    }

    warningArea.innerHTML = warnings.join('');
}

function copyAssignments() {
    const sourceDay = currentDay === 0 ? 1 : 0;
    const targetDay = currentDay;

    if (!confirm(`確定要從 ${sourceDay === 0 ? '週五' : '週六'} 的分配複製到 ${targetDay === 0 ? '週五' : '週六'} 嗎？\n這將會覆蓋目前的安排。`)) {
        return;
    }

    const peopleStayingOnTargetDay = allPeople.filter(p => p[`stay_d${targetDay}_`]);

    peopleStayingOnTargetDay.forEach(person => {
        const sourceRoom = roomAssignments[sourceDay][person.id];
        if (sourceRoom) {
            // 只有來源日有分配，才進行複製
            roomAssignments[targetDay][person.id] = sourceRoom;
        }
    });

    saveData();
    renderPage();
    alert('複製完成！');
}
