import { TopAppBar } from '../components/SharedUI';
import React, { useState } from 'react';
import { useNavigate } from 'react-router';

export default function CharacterConversationScreen() {
 const navigate = useNavigate();
 const [selectedOption, setSelectedOption] = useState<number | null>(null);
 const [showGlossary, setShowGlossary] = useState(false);
 const [showAddPerspective, setShowAddPerspective] = useState(false);
 const [userPerspective, setUserPerspective] = useState('');
 const [perspectives, setPerspectives] = useState<Array<{ name: string; title: string; text: string }>>([
 {
 name: 'PGS. TS. Trần Văn A',
 title: 'Góc nhìn phê bình đương đại',
 text: 'Từ góc nhìn tâm lý học hiện đại, có thể thấy Kiều đang trải qua một dạng"tội lỗi của người sống sót" (survivor\'s guilt) đảo ngược. Nàng tự cứu gia đình nhưng lại cảm thấy có lỗi vì phải đẩy gánh nặng tình yêu dở dang sang cho em gái. Hành động"cậy" và"lạy" vừa là sự nhờ vả, vừa là một hình thức tự trừng phạt tâm lý nhẹ nhàng, minh chứng cho sự giằng xé nội tâm sâu sắc.'
 }
 ]);

 const handleAddPerspective = () => {
 if (userPerspective.trim()) {
 setPerspectives((prev) => [
 ...prev,
 {
 name: 'Bạn (Người đọc tích cực)',
 title: 'Cảm thụ cá nhân',
 text: userPerspective.trim()
 }
 ]);
 setUserPerspective('');
 setShowAddPerspective(false);
 }
 };

 return (
 <div className="bg-background text-on-background antialiased min-h-full pb-28 pt-16 font-body-md">
 {/* TopAppBar */}
 <TopAppBar title="RIVER" showBack onBack={() => navigate('/literature')} />

 {/* Main Content Canvas */}
 <main className="max-w-7xl mx-auto px-4 py-lg grid grid-cols-1 gap-lg">
 {/* Character Context Sidebar */}
 <aside className=" flex flex-col gap-md">
 <div className="bg-surface-container-low rounded-xl p-md shadow-[0_4px_12px_rgba(152,144,232,0.05)] border border-outline-variant/30">
 <div
 className="aspect-[3/4] w-full rounded-lg overflow-hidden mb-4 relative bg-cover bg-center"
 style={{
 backgroundImage: `url('https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80')`
 }}
 >
 <div className="absolute inset-0 bg-gradient-to-t from-surface-container-lowest/90 via-surface-container-lowest/30 to-transparent flex items-end p-4">
 <div>
 <h2 className="font-headline-md text-headline-md text-on-surface font-bold">Thúy Kiều</h2>
 <p className="font-body-sm text-on-surface-variant font-medium">Truyện Kiều - Nguyễn Du</p>
 </div>
 </div>
 </div>

 <div className="space-y-4">
 <div>
 <h3 className="font-label-md text-label-md text-secondary uppercase tracking-wider mb-2 font-bold">
 Bối cảnh hiện tại
 </h3>
 <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
 Kiều vừa quyết định bán mình chuộc cha. Nàng đang tâm sự với Thúy Vân, trao lại kỷ vật tình yêu với Kim Trọng.
 </p>
 </div>

 <hr className="border-outline-variant/50" />

 <div>
 <h3 className="font-label-md text-label-md text-secondary uppercase tracking-wider mb-2 font-bold">
 Chủ đề chính
 </h3>
 <div className="flex flex-wrap gap-2">
 <span className="bg-secondary-container text-on-secondary-container px-3 py-1 rounded-full font-label-md text-label-md font-medium">
 Hiếu đạo
 </span>
 <span className="bg-tertiary-container text-on-tertiary-container px-3 py-1 rounded-full font-label-md text-label-md font-medium">
 Hy sinh
 </span>
 <span className="bg-surface-variant text-on-surface-variant px-3 py-1 rounded-full font-label-md text-label-md font-medium">
 Số phận
 </span>
 </div>
 </div>
 </div>
 </div>
 </aside>

 {/* Main Exploration Area */}
 <div className=" flex flex-col gap-lg">
 {/* Dialogue & Source Text */}
 <section className="bg-surface-container-lowest rounded-xl p-lg shadow-[0_4px_20px_rgba(152,144,232,0.06)] border border-primary/10">
 <div className="flex items-center gap-2 mb-4 text-primary font-bold">
 <span className="material-symbols-outlined" style={{ fontVariationSettings:"'FILL' 1" }}>
 menu_book
 </span>
 <h2 className="font-headline-md text-headline-md">Trích đoạn Trao Duyên</h2>
 </div>

 <blockquote className="pl-4 border-l-4 border-primary-container italic font-body-lg text-body-lg text-on-surface mb-6 space-y-2 leading-relaxed">
 <p>"Cậy em em có chịu lời,</p>
 <p>Ngồi lên cho chị lạy rồi sẽ thưa.</p>
 <p>Giữa đường đứt gánh tương tư,</p>
 <p>Keo loan chắp mối tơ thừa mặc em."</p>
 </blockquote>

 <div className="flex justify-end">
 <button
 onClick={() => setShowGlossary(!showGlossary)}
 className="bg-surface-variant text-on-surface-variant px-4 py-2 rounded-full font-label-md text-label-md hover:bg-surface-dim transition-colors flex items-center gap-2 font-medium"
 >
 <span className="material-symbols-outlined text-[18px]">translate</span>
 <span>{showGlossary ? 'Đóng chú giải' : 'Xem chú giải từ khó'}</span>
 </button>
 </div>

 {/* Glossary Expandable Box */}
 {showGlossary && (
 <div className="mt-4 p-4 rounded-xl bg-surface-container-low border border-surface-variant space-y-2 text-xs text-on-surface-variant animate-in fade-in duration-200">
 <div className="font-bold text-primary text-sm mb-1">Chú giải từ ngữ:</div>
 <p>
 <strong>• Cậy:</strong> Nhờ vả với tất cả niềm tin cậy, gửi gắm tha thiết, khó lòng từ chối.
 </p>
 <p>
 <strong>• Chịu lời:</strong> Nhận lời một cách thấu hiểu, gánh vác trách nhiệm nặng nề.
 </p>
 <p>
 <strong>• Lạy, thưa:</strong> Hành vi trang trọng, kính cẩn, đặt đối phương vào vị thế người thi ân cứu mạng.
 </p>
 <p>
 <strong>• Keo loan:</strong> Chất keo gắn lông chim loan, ẩn dụ cho sự gắn kết vợ chồng bền chặt.
 </p>
 </div>
 )}
 </section>

 {/* Interpretation Canvas (Bento Grid Style) */}
 <section className="grid grid-cols-1 gap-md">
 {/* Analytical Question */}
 <div className="bg-primary-container/10 rounded-xl p-lg border border-primary/20 flex flex-col justify-between">
 <div>
 <div className="flex items-center gap-2 mb-3 text-primary font-bold">
 <span className="material-symbols-outlined" style={{ fontVariationSettings:"'FILL' 1" }}>
 psychology_alt
 </span>
 <h3 className="font-headline-md text-headline-md-mobile text-on-surface">
 Vì sao nhân vật lại làm như vậy?
 </h3>
 </div>
 <p className="font-body-md text-body-md text-on-surface-variant mb-4 leading-relaxed">
 Tại sao Kiều lại dùng những hành động mang tính nghi thức nặng nề ("lạy","thưa") đối với em gái ruột của mình?
 </p>
 </div>

 <div className="space-y-3 mt-4">
 {/* Interpretation Option 1 */}
 <div
 onClick={() => setSelectedOption(1)}
 className={`p-4 rounded-xl border transition-all cursor-pointer group ${
 selectedOption === 1
 ? 'bg-surface-container-lowest border-primary shadow-ambient ring-2 ring-primary/30'
 : 'bg-surface-container-lowest border-outline-variant/30 hover:border-primary/50'
 }`}
 >
 <div className="flex items-start gap-3">
 <span
 className={`material-symbols-outlined mt-1 ${
 selectedOption === 1 ? 'text-primary' : 'text-tertiary group-hover:text-primary'
 }`}
 style={{ fontVariationSettings: selectedOption === 1 ?"'FILL' 1" :"'FILL' 0" }}
 >
 lightbulb
 </span>
 <div>
 <h4 className="font-label-md text-label-md text-on-surface mb-1 font-bold">
 Gánh nặng ân tình
 </h4>
 <p className="font-body-md text-body-md text-on-surface-variant text-sm leading-relaxed">
 Hành động"lạy" thể hiện sự biết ơn tột cùng, vì nàng hiểu việc ép Vân nhận lời trao duyên là một sự hy sinh to lớn của em.
 </p>
 </div>
 </div>
 </div>

 {/* Interpretation Option 2 */}
 <div
 onClick={() => setSelectedOption(2)}
 className={`p-4 rounded-xl border transition-all cursor-pointer group ${
 selectedOption === 2
 ? 'bg-surface-container-lowest border-primary shadow-ambient ring-2 ring-primary/30'
 : 'bg-surface-container-lowest border-outline-variant/30 hover:border-primary/50'
 }`}
 >
 <div className="flex items-start gap-3">
 <span
 className={`material-symbols-outlined mt-1 ${
 selectedOption === 2 ? 'text-primary' : 'text-tertiary group-hover:text-primary'
 }`}
 style={{ fontVariationSettings: selectedOption === 2 ?"'FILL' 1" :"'FILL' 0" }}
 >
 swap_horiz
 </span>
 <div>
 <h4 className="font-label-md text-label-md text-on-surface mb-1 font-bold">
 Thay đổi vai vế
 </h4>
 <p className="font-body-md text-body-md text-on-surface-variant text-sm leading-relaxed">
 Kiều đang tự hạ mình xuống, không còn là chị nói chuyện với em, mà là người chịu ơn đang nài nỉ người thi ân.
 </p>
 </div>
 </div>
 </div>
 </div>
 </div>

 {/* Modern Interpretation Angle */}
 <div className="bg-secondary-container/20 rounded-xl p-lg border border-secondary/20 flex flex-col">
 <div className="flex items-center gap-2 mb-3 text-secondary font-bold">
 <span className="material-symbols-outlined" style={{ fontVariationSettings:"'FILL' 1" }}>
 visibility
 </span>
 <h3 className="font-headline-md text-headline-md-mobile text-on-surface">
 Đây là một cách hiểu...
 </h3>
 </div>

 <div className="space-y-4 flex-grow">
 {perspectives.map((p, idx) => (
 <div key={idx} className="bg-surface-container-lowest rounded-xl p-md border border-outline-variant/30 space-y-3">
 <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
 {p.text}
 </p>
 <div className="flex items-center gap-3 pt-3 border-t border-outline-variant/20">
 <div className="w-10 h-10 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold text-sm">
 {p.name.charAt(0)}
 </div>
 <div>
 <p className="font-label-md text-label-md text-on-surface font-bold">{p.name}</p>
 <p className="font-body-md text-body-md text-on-surface-variant text-xs">{p.title}</p>
 </div>
 </div>
 </div>
 ))}
 </div>

 {showAddPerspective ? (
 <div className="mt-4 p-3 bg-surface-container-lowest rounded-xl border border-primary/30 space-y-2 animate-in fade-in">
 <textarea
 value={userPerspective}
 onChange={(e) => setUserPerspective(e.target.value)}
 placeholder="Viết cảm nhận hoặc góc nhìn của bạn về đoạn trích này..."
 className="w-full text-xs p-2 rounded-lg bg-surface-container-low border border-surface-variant outline-none resize-none h-20"
 />
 <div className="flex justify-end gap-2">
 <button
 onClick={() => setShowAddPerspective(false)}
 className="px-3 py-1 text-xs text-on-surface-variant font-bold"
 >
 Hủy
 </button>
 <button
 onClick={handleAddPerspective}
 className="px-4 py-1.5 bg-primary text-on-primary rounded-lg text-xs font-bold"
 >
 Gửi góc nhìn
 </button>
 </div>
 </div>
 ) : (
 <button
 onClick={() => setShowAddPerspective(true)}
 className="mt-4 w-full bg-surface-container-high hover:bg-surface-dim text-on-surface py-3 rounded-lg font-label-md text-label-md transition-colors flex justify-center items-center gap-2 font-semibold"
 >
 <span className="material-symbols-outlined">add_comment</span>
 <span>Thêm góc nhìn của bạn</span>
 </button>
 )}
 </div>
 </section>
 </div>
 </main>
 </div>
 );
}
