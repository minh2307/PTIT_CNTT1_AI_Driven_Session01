// S01-S1: Bộ lọc việc trong tuần (thisWeek) và bảng trường hợp kiểm chứng.
const tasks = [
  { id: 'T1', title: 'Gửi báo cáo tuần', due: '2026-12-06', done: false },
  { id: 'T2', title: 'Họp nhóm', due: '2026-12-07', done: false },
  { id: 'T3', title: 'Duyệt giao diện', due: '2026-12-06', done: true },
  { id: 'T4', title: 'Chốt danh sách khách mời', due: '2026-12-08', done: false },
  { id: 'T5', title: 'Đặt phòng họp', due: '2026-12-07', done: true },
  { id: 'T6', title: 'Gửi biên bản họp', due: '2026-12-08', done: false },
  { id: 'T7', title: 'Tổng kết năm', due: '2027-01-01', done: false },
  { id: 'T8', title: 'Viết tài liệu hướng dẫn', due: null, done: false },
];

// Ngày hôm nay theo giờ của máy, dạng 'YYYY-MM-DD'.
function todayLocal(now) {
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

// Việc trong tuần: việc chưa xong, có hạn nằm từ Thứ Hai đến hết Chủ Nhật của tuần hiện tại theo giờ máy.
function thisWeek(tasks, now) {
  const dayOfWeek = now.getDay();
  const diffToMonday = dayOfWeek === 0 ? -6 : 1 - dayOfWeek;
  const mondayDate = new Date(now.getFullYear(), now.getMonth(), now.getDate() + diffToMonday);
  const sundayDate = new Date(mondayDate.getFullYear(), mondayDate.getMonth(), mondayDate.getDate() + 6);
  const monday = todayLocal(mondayDate);
  const sunday = todayLocal(sundayDate);
  return tasks.filter(t => !t.done && t.due !== null && t.due >= monday && t.due <= sunday);
}

const cases = [
  ['Chủ Nhật 06/12 22:00 (cuối tuần trước)', new Date(2026, 11, 6, 22, 0), 'T1'],
  ['Thứ Hai 07/12 06:30 (sáng sớm đầu tuần)', new Date(2026, 11, 7, 6, 30), 'T2,T4,T6'],
  ['Thứ Hai 07/12 09:00', new Date(2026, 11, 7, 9, 0), 'T2,T4,T6'],
  ['Chủ Nhật 13/12 21:00 (cuối tuần 07/12)', new Date(2026, 11, 13, 21, 0), 'T2,T4,T6'],
  ['Thứ Hai 14/12 06:30 (sáng sớm tuần mới)', new Date(2026, 11, 14, 6, 30), ''],
  ['Chủ Nhật 03/01 20:00 (cuối tuần giao năm)', new Date(2027, 0, 3, 20, 0), 'T7'],
  ['Thứ Hai 04/01 09:00 (sau tuần giao năm)', new Date(2027, 0, 4, 9, 0), ''],
];

module.exports = { tasks, todayLocal, thisWeek, cases };

if (require.main === module) {
  for (const [name, now, expected] of cases) {
    const actual = thisWeek(tasks, now).map(t => t.id).join(',');
    console.log(`${name} | mong đợi: ${expected} | thực tế: ${actual}`);
  }
}
