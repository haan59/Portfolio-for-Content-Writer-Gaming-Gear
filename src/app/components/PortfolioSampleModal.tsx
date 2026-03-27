import { X } from 'lucide-react';

interface PortfolioSampleModalProps {
    isOpen: boolean;
    onClose: () => void;
    sample: {
        title: string;
        category: string;
        content: React.ReactNode;
    } | null;
}

const modalStyles = `
    @keyframes fadeIn {
        from { opacity: 0; }
        to { opacity: 1; }
    }
    @keyframes slideUp {
        from { opacity: 0; transform: scale(0.95) translateY(10px); }
        to { opacity: 1; transform: scale(1) translateY(0); }
    }
    .modal-backdrop { animation: fadeIn 0.3s ease-out; }
    .modal-content { animation: slideUp 0.3s ease-out; }
`;

export function PortfolioSampleModal({ isOpen, onClose, sample }: PortfolioSampleModalProps) {
    if (!isOpen || !sample) return null;

    return (
        <>
            <style>{modalStyles}</style>
            <div className="modal-backdrop fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4 overflow-y-auto" onClick={onClose} role="presentation">
                <div className="modal-content bg-neutral-950 border border-neutral-800 rounded-2xl w-full max-w-3xl my-8" onClick={(e) => e.stopPropagation()}>
                    {/* Header */}
                    <div className="sticky top-0 flex items-center justify-between p-6 border-b border-neutral-800 bg-neutral-950">
                        <div>
                            <div className="inline-flex items-center gap-2 px-3 py-1 bg-emerald-500/10 text-emerald-400 rounded-full text-sm mb-2">{sample.category}</div>
                            <h2 className="text-2xl font-bold text-white">{sample.title}</h2>
                        </div>
                        <button onClick={onClose} className="p-2 hover:bg-neutral-900 rounded-lg transition-colors" aria-label="Close">
                            <X className="text-neutral-400" size={24} />
                        </button>
                    </div>

                    {/* Content */}
                    <div className="p-8 prose prose-invert max-w-none overflow-y-auto max-h-[calc(100vh-200px)]">{sample.content}</div>

                    {/* Footer */}
                    <div className="p-6 border-t border-neutral-800 flex justify-end">
                        <button onClick={onClose} className="px-6 py-2 bg-neutral-900 hover:bg-neutral-800 text-white rounded-lg transition-colors">
                            Đóng
                        </button>
                    </div>
                </div>
            </div>
        </>
    );
}
