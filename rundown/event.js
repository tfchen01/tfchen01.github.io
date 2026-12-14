class ProcessEvent {
    constructor(name, sDay, sHour, sMin, eDay, eHour, eMin, location, pic, soundNotes, id = null) {
        this.name = name;
        this.sDay = parseInt(sDay);
        this.sHour = parseInt(sHour);
        this.sMin = parseInt(sMin);
        this.eDay = parseInt(eDay);
        this.eHour = parseInt(eHour);
        this.eMin = parseInt(eMin);
        this.location = location;
        this.pic = pic;
        this.soundNotes = soundNotes;
        this.id = id || 'event_' + Date.now() + Math.random();
    }

    // 用於排序的計算值 (總分鐘數)
    getStartTimeValue() {
        return (this.sDay - 1) * 1440 + this.sHour * 60 + this.sMin;
    }

    getDuration() {
        const endValue = (this.eDay - 1) * 1440 + this.eHour * 60 + this.eMin;
        return endValue - this.getStartTimeValue();
    }
}

let events_list = [];
let editing_id = null;

function save_data() {
    localStorage.setItem('events_data', JSON.stringify(events_list));
}

function load_data() {
    const data = localStorage.getItem('events_data');
    if (data) {
        events_list = JSON.parse(data).map(e => new ProcessEvent(
            e.name, e.sDay, e.sHour, e.sMin, e.eDay, e.eHour, e.eMin, e.location, e.pic, e.soundNotes, e.id
        ));
    }
}

function clear_selection() {
    editing_id = null;
    reset_form();
    render_list();
}

function reset_form() {
    const container = document.getElementById('editor_container');
    if (container) container.classList.remove('edit_mode');
    
    document.getElementById('form_title').innerText = "新增流程事件";
    const submit_btn = document.getElementById('submit_btn');
    if (submit_btn) {
        submit_btn.innerText = "確認新增";
        submit_btn.className = "btn_main btn_add";
    }
    
    const delete_btn = document.getElementById('delete_btn');
    if (delete_btn) delete_btn.style.display = "none";
    
    document.getElementById('name').value = '';
    /*
    document.getElementById('s_day').value = '1';
    document.getElementById('s_hour').value = '8';
    document.getElementById('s_min').value = '0';
    document.getElementById('e_day').value = '1';
    document.getElementById('e_hour').value = '9';
    document.getElementById('e_min').value = '0';
    */
    document.getElementById('location').value = '';
    document.getElementById('pic').value = '';
    document.getElementById('sound_notes').value = '';
}

function handle_form_submit() {
    const name = document.getElementById('name').value;
    if (!name) return alert("請輸入名稱");

    const startDay = parseInt(document.getElementById('s_day').value);
    const startHour = parseInt(document.getElementById('s_hour').value);
    const startMinute = parseInt(document.getElementById('s_min').value);
    const endDay = parseInt(document.getElementById('e_day').value);
    const endHour = parseInt(document.getElementById('e_hour').value);
    const endMinute = parseInt(document.getElementById('e_min').value);
    let start = (startDay - 1) * 24 + startHour + startMinute / 60;
    let end = (endDay - 1) * 24 + endHour + endMinute / 60;
    if (start >= end) { 
        alert('結束時間必須晚於開始時間');
        return null; 
    }

    const data = [
        document.getElementById('name').value,
        startDay, startHour, startMinute,
        endDay, endHour, endMinute,
        document.getElementById('location').value, document.getElementById('pic').value, document.getElementById('sound_notes').value
    ];
    

    if (editing_id !== null) {
        const idx = events_list.findIndex(x => x.id === editing_id);
        if (idx !== -1) {
            events_list[idx] = new ProcessEvent(...data, editing_id);
        }
    } else {
        events_list.push(new ProcessEvent(...data));
    }
    
    save_data();
    clear_selection();
}

function handle_delete_event() {
    if (editing_id === null) return;
    const ev = events_list.find(x => x.id === editing_id);
    if (confirm(`確定要刪除「${ev.name}」嗎？`)) {
        events_list = events_list.filter(x => x.id !== editing_id);
        save_data();
        clear_selection();
    }
}

function render_list() {
    const container = document.getElementById('list_container');
    if (!container) return;
    container.innerHTML = '';

    // 依照開始時間排序，並依開始日分組
    const sortedEvents = [...events_list].sort((a, b) => a.getStartTimeValue() - b.getStartTimeValue());

    [1, 2].forEach(day => {
        const dayEvents = sortedEvents.filter(ev => ev.sDay === day);
        const dayGroup = document.createElement('div');
        dayGroup.className = 'day_group';
        dayGroup.innerHTML = `<div class="day_title">${day === 1 ? '第一天' : '第二天'}</div>`;

        dayEvents.forEach(ev => {
            const item = document.createElement('div');
            item.className = `person_item ${editing_id === ev.id ? 'selected' : ''}`;
            
            const sDayStr = `第${['', '一', '二'][ev.sDay]}天`;
            const eDayStr = (ev.eDay == ev.sDay) ? '' : `第${['', '一', '二'][ev.eDay]}天`;
            const timeStr = `${sDayStr} ${String(ev.sHour).padStart(2, '0')}:${String(ev.sMin).padStart(2, '0')} - ${eDayStr} ${String(ev.eHour).padStart(2, '0')}:${String(ev.eMin).padStart(2, '0')} ( ${ev.getDuration()} 分鐘 )`;
            
            const locationPart = ev.location ? `地點：${ev.location}` : '';
            const picPart = ev.pic ? `負責人：${ev.pic}` : '';
            const combinedNote = [locationPart, picPart].filter(Boolean).join(' | ');

            item.innerHTML = `
                <div class="person_content">
                    <div class="person_main"><b>${ev.name}</b> | ${timeStr}</div>
                    ${combinedNote ? `<div class="person_note">${combinedNote}</div>` : ''}
                    ${ev.soundNotes ? `<div class="person_note">音控：${ev.soundNotes}</div>` : ''}
                </div>
            `;
            
            item.onclick = (e) => {
                e.stopPropagation();
                start_edit(ev);
            };
            dayGroup.appendChild(item);
        });

        container.appendChild(dayGroup);
    });

    render_overlap_warnings();
}

function format_overlap_time(totalMinutes, isEnd) {
    let day = Math.floor(totalMinutes / 1440) + 1;
    let minuteOfDay = totalMinutes % 1440;
    if (isEnd && minuteOfDay === 0 && totalMinutes > 0) {
        day -= 1;
        minuteOfDay = 1440;
    }

    const dayName = day === 1 ? '第一天' : day === 2 ? '第二天' : `第${day}天`;
    const hour = Math.floor(minuteOfDay / 60);
    const minute = minuteOfDay % 60;
    return { day, dayName, time: `${String(hour).padStart(2, '0')}:${String(minute).padStart(2, '0')}` };
}

function render_overlap_warnings() {
    const container = document.getElementById('overlap_warnings');
    if (!container) return;
    container.innerHTML = '';

    const overlaps = [];
    for (let i = 0; i < events_list.length; i++) {
        const eventA = events_list[i];
        const startA = eventA.getStartTimeValue();
        const endA = startA + eventA.getDuration();

        for (let j = i + 1; j < events_list.length; j++) {
            const eventB = events_list[j];
            const startB = eventB.getStartTimeValue();
            const endB = startB + eventB.getDuration();
            const overlapStart = Math.max(startA, startB);
            const overlapEnd = Math.min(endA, endB);

            if (overlapStart < overlapEnd) overlaps.push([overlapStart, overlapEnd]);
        }
    }

    overlaps.sort((a, b) => a[0] - b[0]);
    const mergedOverlaps = [];
    overlaps.forEach(([start, end]) => {
        const lastOverlap = mergedOverlaps[mergedOverlaps.length - 1];
        if (lastOverlap && start <= lastOverlap[1]) {
            lastOverlap[1] = Math.max(lastOverlap[1], end);
        } else {
            mergedOverlaps.push([start, end]);
        }
    });

    const scheduleIntervals = events_list
        .map(event => ({
            start: event.getStartTimeValue(),
            end: event.getStartTimeValue() + event.getDuration(),
            startDay: event.sDay,
            endDay: event.eDay
        }))
        .sort((a, b) => a.start - b.start);
    const gapRanges = [];
    let coveredUntil = null;
    let coveredUntilDay = null;
    scheduleIntervals.forEach(({ start, end, startDay, endDay }) => {
        if (coveredUntil !== null && start > coveredUntil) {
            if (!(coveredUntilDay === 1 && startDay === 2)) {
                gapRanges.push([coveredUntil, start]);
            }
            coveredUntil = end;
            coveredUntilDay = endDay;
        } else if (coveredUntil === null || end > coveredUntil) {
            coveredUntil = end;
            coveredUntilDay = endDay;
        } else if (end === coveredUntil) {
            coveredUntilDay = Math.max(coveredUntilDay, endDay);
        }
    });

    const warnings = [
        ...mergedOverlaps.map(([start, end]) => ({ start, end, type: 'overlap' })),
        ...gapRanges.map(([start, end]) => ({ start, end, type: 'gap' }))
    ].sort((a, b) => a.start - b.start);

    container.hidden = warnings.length === 0;
    warnings.forEach(({ start, end, type }) => {
        const startTime = format_overlap_time(start, false);
        const endTime = format_overlap_time(end, true);
        const endLabel = startTime.day === endTime.day ? endTime.time : `${endTime.dayName} ${endTime.time}`;
        const warning = document.createElement('div');
        warning.className = 'warning-msg red';
        warning.textContent = `警告：${startTime.dayName} ${startTime.time}-${endLabel} 有${type === 'overlap' ? '重疊事件' : '空白時段'}`;
        container.appendChild(warning);
    });
}

function start_edit(ev) {
    editing_id = ev.id;
    render_list();
    
    const container = document.getElementById('editor_container');
    if (container) container.classList.add('edit_mode');
    
    document.getElementById('form_title').innerText = `編輯：${ev.name}`;
    const submit_btn = document.getElementById('submit_btn');
    if (submit_btn) {
        submit_btn.innerText = "儲存修改";
        submit_btn.className = "btn_main btn_edit";
    }
    
    const delete_btn = document.getElementById('delete_btn');
    if (delete_btn) delete_btn.style.display = "block";
    
    document.getElementById('name').value = ev.name;
    document.getElementById('s_day').value = ev.sDay;
    document.getElementById('s_hour').value = ev.sHour;
    document.getElementById('s_min').value = ev.sMin;
    document.getElementById('e_day').value = ev.eDay;
    document.getElementById('e_hour').value = ev.eHour;
    document.getElementById('e_min').value = ev.eMin;
    document.getElementById('location').value = ev.location;
    document.getElementById('pic').value = ev.pic;
    document.getElementById('sound_notes').value = ev.soundNotes;
}

document.addEventListener("DOMContentLoaded", () => {
    load_data();
    render_list();

    // 分鐘輸入循環邏輯 (0-55 循環)
    ['s_min', 'e_min'].forEach(id => {
        const el = document.getElementById(id);
        
        el.addEventListener('input', function() {
            if (this.value === "") return;
            const val = parseInt(this.value);
            if (val >= 60) this.value = 0;
            else if (val < 0) this.value = 55;
        });
    });
});
