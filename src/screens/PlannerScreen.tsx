import React, { useState } from 'react';
import { useNavigate } from 'react-router';

export default function PlannerScreen() {
 const navigate = useNavigate();
 const [tasks, setTasks] = useState<{id: string, text: string, done: boolean}[]>([
 { id: '1', text: 'Ôn tập Toán phần Trọng âm', done: false },
 { id: '2', text: 'Làm bài kiểm tra Ngữ Văn 15p', done: true },
 ]);
 const [newTask, setNewTask] = useState('');

 const addTask = (e: React.FormEvent) => {
 e.preventDefault();
 if (!newTask.trim()) return;
 setTasks([...tasks, { id: Date.now().toString(), text: newTask.trim(), done: false }]);
 setNewTask('');
 };

 const toggleTask = (id: string) => {
 setTasks(tasks.map(t => t.id === id ? { ...t, done: !t.done } : t));
 };

 const deleteTask = (id: string) => {
 setTasks(tasks.filter(t => t.id !== id));
 };

 return (
 <div className="bg-background text-on-background min-h-full flex flex-col antialiased">
 <header className="px-gutter py-md flex items-center justify-between border-b border-surface-variant/30">
 <button onClick={() => navigate('/home')} className="text-on-surface-variant">
 <span className="material-symbols-outlined">arrow_back</span>
 </button>
 <h1 className="font-headline-md">Kế hoạch học tập</h1>
 <div className="w-6" />
 </header>

 <main className="flex-1 p-gutter max-w-[512px] mx-auto w-full">
 <form onSubmit={addTask} className="flex gap-sm mb-lg">
 <input
 type="text"
 value={newTask}
 onChange={(e) => setNewTask(e.target.value)}
 placeholder="Thêm nhiệm vụ mới..."
 className="flex-1 px-4 py-3 rounded-xl bg-surface-container-lowest border border-surface-variant focus:outline-none focus:border-primary font-body-md"
 />
 <button type="submit" className="bg-primary text-on-primary px-4 py-3 rounded-xl font-label-md">
 <span className="material-symbols-outlined">add</span>
 </button>
 </form>

 <div className="space-y-sm pb-[100px]">
 {tasks.length === 0 ? (
 <div className="text-center py-xl text-on-surface-variant">
 <span className="material-symbols-outlined text-4xl mb-4">fact_check</span>
 <p className="font-body-md">Chưa có nhiệm vụ nào.</p>
 </div>
 ) : (
 tasks.map(task => (
 <div key={task.id} className="flex items-center justify-between p-4 bg-surface-container-low rounded-xl border border-surface-variant/30">
 <div className="flex items-center gap-3 flex-1 cursor-pointer" onClick={() => toggleTask(task.id)}>
 <span className={`material-symbols-outlined ${task.done ? 'text-primary' : 'text-on-surface-variant'}`}>
 {task.done ? 'check_circle' : 'radio_button_unchecked'}
 </span>
 <span className={`font-body-md ${task.done ? 'line-through text-on-surface-variant' : 'text-on-surface'}`}>
 {task.text}
 </span>
 </div>
 <button onClick={() => deleteTask(task.id)} className="text-error/80 hover:text-error ml-2">
 <span className="material-symbols-outlined text-[20px]">delete</span>
 </button>
 </div>
 ))
 )}
 </div>
 </main>
 </div>
 );
}
