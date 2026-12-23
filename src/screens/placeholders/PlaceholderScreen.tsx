import React from 'react';

export default function PlaceholderScreen({ title }: { title: string }) {
 return (
 <div className="bg-background text-on-background min-h-full flex flex-col antialiased">
 <header className="px-gutter py-md">
 <h1 className="font-display-md text-display-md">{title}</h1>
 </header>
 <main className="flex-1 flex flex-col items-center justify-center p-gutter text-center">
 <span className="material-symbols-outlined text-4xl text-primary mb-2">construction</span>
 <h2 className="font-headline-md text-on-surface-variant">Tính năng đang xây dựng</h2>
 <p className="font-body-md text-on-surface-variant mt-2 max-w-[300px]">
 Màn hình {title} đang được hoàn thiện. Vui lòng quay lại sau.
 </p>
 </main>
 </div>
 );
}
