import React from 'react';
import { useNotification } from '../context/NotificationContext';
import { X, CheckCircle, AlertCircle, Info, AlertTriangle } from 'lucide-react';

export default function NotificationContainer() {
    const { notifications, hideNotification } = useNotification();

    return (
        <div className="fixed bottom-4 right-4 z-50 flex flex-col gap-2 max-w-sm w-full pointer-events-none">
            {notifications.map((notification) => (
                <div
                    key={notification.id}
                    className={`pointer-events-auto flex items-start p-4 rounded-lg shadow-lg border animate-slide-in-right ${notification.type === 'success' ? 'bg-green-900/90 border-green-700 text-green-100' :
                            notification.type === 'error' ? 'bg-red-900/90 border-red-700 text-red-100' :
                                notification.type === 'warning' ? 'bg-yellow-900/90 border-yellow-700 text-yellow-100' :
                                    'bg-slate-900/90 border-slate-700 text-slate-100'
                        }`}
                >
                    <div className="flex-shrink-0 mt-0.5">
                        {notification.type === 'success' && <CheckCircle className="w-5 h-5" />}
                        {notification.type === 'error' && <AlertCircle className="w-5 h-5" />}
                        {notification.type === 'warning' && <AlertTriangle className="w-5 h-5" />}
                        {notification.type === 'info' && <Info className="w-5 h-5" />}
                    </div>
                    <div className="ml-3 flex-1">
                        <p className="text-sm font-medium">{notification.message}</p>
                    </div>
                    <button
                        onClick={() => hideNotification(notification.id)}
                        className="ml-4 flex-shrink-0 inline-flex text-gray-400 hover:text-white transition-colors"
                    >
                        <X className="w-4 h-4" />
                    </button>
                </div>
            ))}
        </div>
    );
}
