class Absence {
    constructor(d1, t1, d2, t2) {
        this.start_day_ = d1; 
        this.start_time_ = t1; 
        this.end_day_ = d2; 
        this.end_time_ = t2;
    }
}
class Person {
    constructor(name, gender, group, team, s1, s2, note, abs = []) {
        this.name_ = name; 
        this.gender_ = gender; 
        this.group_ = group; 
        this.team_ = team;

        this.stay_d0_ = s1; 
        this.stay_d1_ = s2; 
        this.absences_ = abs;

        this.note_ = note; 
        
        this.id = Date.now() + Math.random(); 

        this.order = Date.now();
    }
}

const valid_gender = ["乾", "坤"];
const valid_group = ["幹部", "組員", "機動", "外部"];
let people_list = [];
let editing_id = null;
let dragging_id = null;

/* ======================================================================== 
  本地儲存與讀取資料
======================================================================== */
function save_data() { 
    localStorage.setItem('people_data', JSON.stringify(people_list)); 
    sync_room_assignments();
}
function sync_room_assignments() {
    const data = localStorage.getItem('room_assignments');
    if (!data) return;

    const assignments = JSON.parse(data);
    let changed = false;
    [0, 1].forEach(day => {
        const dayAssignments = assignments[day] || {};
        Object.keys(dayAssignments).forEach(personId => {
            const person = people_list.find(p => String(p.id) === personId);
            if (!person || !person[`stay_d${day}_`]) {
                delete dayAssignments[personId];
                changed = true;
            }
        });
        assignments[day] = dayAssignments;
    });

    if (changed) {
        localStorage.setItem('room_assignments', JSON.stringify(assignments));
    }
}
function load_data() {
    const data = localStorage.getItem('people_data');
    if (data) {
        people_list = JSON.parse(data).map(p => {
            const absences = p.absences_.map(a => new Absence(a.start_day_, a.start_time_, a.end_day_, a.end_time_));
            const person = new Person(p.name_, p.gender_, p.group_, p.team_, p.stay_d0_, p.stay_d1_, p.note_, absences);
            person.id = p.id; person.order = p.order;
            return person;
        });
    }
}

/* ======================================================================== 
  點擊空白時重置為新增人員模式
======================================================================== */
function clear_selection() { 
    editing_id = null; 
    reset_form(); 
    render_list(); 
}
function reset_form() {
    const container = document.getElementById('editor_container');
    container.classList.remove('edit_mode');
    document.getElementById('form_title').innerText = "新增人員";
    const submit_btn = document.getElementById('submit_btn');
    submit_btn.innerText = "確認新增"; submit_btn.className = "btn_main btn_add";
    document.getElementById('delete_btn').style.display = "none";
    document.getElementById('name').value = ''; document.getElementById('team').value = '';
    document.getElementById('note').value = ''; document.getElementById('stay_d0').checked = false;
    document.getElementById('stay_d1').checked = false; document.getElementById('absences_inputs').innerHTML = '';
}

/* ======================================================================== 
  送出新增人員
======================================================================== */
function handle_form_submit() {
    const name = document.getElementById('name').value;
    if (!name) 
        return alert("請輸入姓名");
    const abs = Array.from(document.querySelectorAll('.absence_entry')).map(en => 
        new Absence(en.querySelector('.s_day').value, en.querySelector('.s_time').value, 
                    en.querySelector('.e_day').value, en.querySelector('.e_time').value)
    );
    const gender = document.getElementById('gender').value;
    const group = document.getElementById('group').value;
    const team = document.getElementById('team').value;
    const s1 = document.getElementById('stay_d0').checked;
    const s2 = document.getElementById('stay_d1').checked;
    const note = document.getElementById('note').value;

    if (editing_id !== null) {
        const idx = people_list.findIndex(x => x.id === editing_id);
        const old_order = people_list[idx].order;
        const updated = new Person(name, gender, group, team, s1, s2, note, abs);
        updated.id = editing_id; updated.order = old_order;
        people_list[idx] = updated;
    } else {
        people_list.push(new Person(name, gender, group, team, s1, s2, note, abs));
    }
    save_data(); clear_selection();
}

/* ======================================================================== 
  刪除人員
======================================================================== */
function handle_delete_person() {
    if (editing_id === null) 
        return;
    const p = people_list.find(x => x.id === editing_id);
    if (confirm(`確定要刪除「${p.name_}」嗎？`)) {
        people_list = people_list.filter(x => x.id !== editing_id);
        save_data(); clear_selection();
    }
}

/* ======================================================================== 
  渲染表格主函數
======================================================================== */
function render_list() {
    const container = document.getElementById('list_container');
    container.innerHTML = '';
    const dry_count = people_list.filter(p => p.gender_ === '乾').length;
    const kun_count = people_list.filter(p => p.gender_ === '坤').length;
    document.getElementById('list_title').innerText = `人員名單（乾：${dry_count}　坤：${kun_count}）`;
    valid_gender.forEach(gender => {
        const g_wrap = document.createElement('div');
        g_wrap.className = `gender_group group_${gender}`;
        const gender_count = people_list.filter(p => p.gender_ === gender).length;
        g_wrap.innerHTML = `<div class="gender_title">${gender}道（${gender_count}）</div>`;
        valid_group.forEach(group_name => {
            const sub_group = document.createElement('div');
            sub_group.className = 'sub_group';
            const group_count = people_list.filter(p => p.gender_ === gender && p.group_ === group_name).length;
            sub_group.innerHTML = `<div class="sub_group_title">${group_name}（${group_count}）</div>`;
            const filtered = people_list.filter(p => p.gender_ === gender && p.group_ === group_name).sort((a, b) => a.order - b.order);
            filtered.forEach(person => {
                const item = document.createElement('div');
                const is_dragging = dragging_id === person.id;
                item.className = `person_item ${editing_id === person.id ? 'selected' : ''} ${is_dragging ? 'dragging' : ''}`;
                item.draggable = true; item.dataset.id = person.id;
                let team_str = person.team_ ? ` | 第${person.team_}小隊` : '';
                let stay_info = []; if (person.stay_d0_) stay_info.push("週五留宿"); if (person.stay_d1_) stay_info.push("週六留宿");
                let stay_str = stay_info.length ? ` | ${stay_info.join("、")}` : "";
                let note_html = ""; if (person.note_) note_html += `<div class="person_note">${person.note_}</div>`;
                person.absences_.forEach(a => { note_html += `<div class="person_note">缺席：第 ${a.start_day_} 日 ${a.start_time_} 時 至 第 ${a.end_day_} 日 ${a.end_time_} 時</div>`; });
                item.innerHTML = `<div class="drag_handle" draggable="false">☰</div><div class="person_content"><div class="person_main"><b>${person.name_}</b> | ${person.group_}${team_str}${stay_str}</div>${note_html}</div>`;
                item.onclick = (e) => { e.stopPropagation(); start_edit(person); };
                item.ondragstart = (e) => { 
                    dragging_id = person.id; 
                    setTimeout(() => render_list(), 0); // 延遲渲染以確保拖曳圖示正確生成
                    e.dataTransfer.setData('text/plain', person.id); 
                };
                item.ondragend = () => { dragging_id = null; render_list(); };
                item.ondragover = (e) => {
                    e.preventDefault();
                    if (dragging_id === null || dragging_id === person.id) return;
                    const drag_p = people_list.find(p => p.id === dragging_id);
                    if (!drag_p || drag_p.gender_ !== person.gender_ || drag_p.group_ !== person.group_) return;
                    
                    const group_people = people_list.filter(p => p.gender_ === person.gender_ && p.group_ === person.group_).sort((a, b) => a.order - b.order);
                    const drag_idx = group_people.findIndex(p => p.id === dragging_id);
                    const target_idx = group_people.findIndex(p => p.id === person.id);
                    
                    if (drag_idx !== -1 && target_idx !== -1 && drag_idx !== target_idx) {
                        const orders = group_people.map(p => p.order);
                        const [moved] = group_people.splice(drag_idx, 1);
                        group_people.splice(target_idx, 0, moved);
                        group_people.forEach((p, i) => { p.order = orders[i]; });
                        save_data(); render_list();
                    }
                };
                sub_group.appendChild(item);
            });
            g_wrap.appendChild(sub_group);
        });
        container.appendChild(g_wrap);
    });
}

/* ======================================================================== 
  編輯人員
======================================================================== */
function start_edit(p) {
    editing_id = p.id; render_list();
    document.getElementById('editor_container').classList.add('edit_mode');
    document.getElementById('form_title').innerText = `編輯：${p.name_}`;
    const submit_btn = document.getElementById('submit_btn');
    submit_btn.innerText = "儲存修改"; submit_btn.className = "btn_main btn_edit";
    document.getElementById('delete_btn').style.display = "block";
    document.getElementById('name').value = p.name_; document.getElementById('gender').value = p.gender_;
    document.getElementById('group').value = p.group_; document.getElementById('team').value = p.team_;
    document.getElementById('stay_d0').checked = p.stay_d0_; document.getElementById('stay_d1').checked = p.stay_d1_;
    document.getElementById('note').value = p.note_;
    const abs_in = document.getElementById('absences_inputs'); abs_in.innerHTML = '';
    p.absences_.forEach(a => add_absence_input(a.start_day_, a.start_time_, a.end_day_, a.end_time_));
}
function add_absence_input(d1 = '', t1 = '', d2 = '', t2 = '') {
    const div = document.createElement('div');
    div.className = 'absence_entry';
    div.innerHTML = `第<input type="number" class="s_day" style="width:40px" value="${d1}" min="0">日 <input type="number" class="s_time" style="width:40px" value="${t1}" min="0" max="24">時 至 第<input type="number" class="e_day" style="width:40px" value="${d2}" min="0">日 <input type="number" class="e_time" style="width:40px" value="${t2}" min="0" max="24">時 <div style="flex-grow: 1;"></div><button class="btn_delete_absence" onclick="this.parentElement.remove()">✕</button>`;
    document.getElementById('absences_inputs').appendChild(div);
}

/* ======================================================================== 
  頁面載入時觸發
======================================================================== */
load_data(); 
render_list();