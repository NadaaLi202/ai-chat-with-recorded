// import React, { useEffect, useState } from "react";
// import { Send, Mic, Square } from "lucide-react";
// import { useReactMediaRecorder } from "react-media-recorder";



// function ChatInput({
//     darkMode,
//     input,
//     setinput,
//     loading,
//     handleSendMessage,
//     onSendVoice // اختياري
// }) {
//     // useReactMediaRecorder يسهّل التسجيل
//     const {
//         status, // "idle" | "recording" | "stopped" | ...
//         startRecording,
//         stopRecording,
//         mediaBlobUrl
//     } = useReactMediaRecorder({ audio: true });

//     const [localAudioUrl, setLocalAudioUrl] = useState(null);

//     // كلما تغيّر mediaBlobUrl بعد إيقاف التسجيل، نخزّنها للـ preview ونحوّلها لـ blob وننادي callback لو موجود
//     useEffect(() => {
//         let mounted = true;
//         const handleBlob = async () => {
//             if (!mediaBlobUrl) return;
//             setLocalAudioUrl(mediaBlobUrl);

//             if (typeof onSendVoice === "function") {
//                 try {
//                     const resp = await fetch(mediaBlobUrl);
//                     const blob = await resp.blob();
//                     // نادّي الـ parent بالـ blob (لو عايزة ترفعيه لـ Firebase فيه تتعامل هنا)
//                     onSendVoice(blob);
//                 } catch (err) {
//                     console.error("Failed to convert mediaBlobUrl to blob:", err);
//                 }
//             }
//         };

//         if (mounted) handleBlob();
//         return () => { mounted = false; };
//     }, [mediaBlobUrl, onSendVoice]);

//     const isRecording = status === "recording";

//     return (
//         <div
//             className={`${darkMode
//                 ? "bg-gray-800 border-t border-gray-700"
//                 : "bg-white border-t border-gray-200"
//                 } p-4`}
//         >
//             <div className="max-w-5xl mx-auto">
//                 <div className="flex items-center space-x-3">
//                     {/* زر المايك: يبدأ/يوقف التسجيل */}
//                     <button
//                         type="button"
//                         onClick={() => (isRecording ? stopRecording() : startRecording())}
//                         className={`p-3 rounded-full transition-colors shadow-md cursor-pointer flex items-center justify-center
//               ${isRecording ? "bg-red-600" : (darkMode ? "bg-gray-700" : "bg-white")}
//             `}
//                         title={isRecording ? "إيقاف التسجيل" : "ابدأ التسجيل"}
//                     >
//                         {isRecording ? (
//                             <Square className={`${darkMode ? "text-white" : "text-red-600"}`} />
//                         ) : (
//                             <Mic className={`${darkMode ? "text-white" : "text-gray-800"}`} />
//                         )}
//                     </button>

//                     {/* حقل الإدخال النصي */}
//                     <input
//                         type="text"
//                         placeholder="Type your message"
//                         value={input}
//                         onChange={(e) => setinput(e.target.value)}
//                         onKeyDown={(e) => {
//                             if (e.key === "Enter" && !e.shiftKey) {
//                                 e.preventDefault();
//                                 handleSendMessage();
//                             }
//                         }}
//                         className={`flex-1 border ${darkMode
//                             ? "bg-gray-700 border-gray-600 text-white placeholder-gray-400"
//                             : "bg-white border-gray-300 text-gray-900"
//                             } rounded-full px-5 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent`}
//                     />

//                     {/* زر الإرسال */}
//                     <button
//                         className="p-3 rounded-full transition-colors shadow-md cursor-pointer"
//                         onClick={handleSendMessage}
//                         disabled={loading || !input.trim()}
//                         title="Send"
//                     >
//                         <Send className={`${darkMode ? "text-white" : "text-gray-800"}`} />
//                     </button>
//                 </div>

//                 {/* عرض معاينة للصوت بعد التسجيل (لو موجود) */}
//                 {localAudioUrl && (
//                     <div className="mt-3 max-w-5xl mx-auto">
//                         <audio src={localAudioUrl} controls />
//                     </div>
//                 )}
//             </div>
//         </div>
//     );
// }

// export default ChatInput;







import React, { useState } from "react";
import { Send, Mic, Square } from "lucide-react";
import { useReactMediaRecorder } from "react-media-recorder";

function ChatInput({ darkMode, input, setInput, loading, handleSendMessage, onSendVoice }) {
    const [localAudioUrl, setLocalAudioUrl] = useState(null);

    const { status, startRecording, stopRecording } = useReactMediaRecorder({
        audio: true,
        onStop: async (blobUrl, blob) => {
            setLocalAudioUrl(blobUrl);
            if (blob && typeof onSendVoice === "function") {
                onSendVoice(blob);
            }
        },
    });

    const isRecording = status === "recording";

    return (
        <div className={`${darkMode ? "bg-gray-800 border-t border-gray-700" : "bg-white border-t border-gray-200"} p-4`}>
            <div className="max-w-5xl mx-auto">
                <div className="flex items-center space-x-3">
                    <button
                        type="button"
                        onClick={() => (isRecording ? stopRecording() : startRecording())}
                        className={`p-3 rounded-full transition-colors shadow-md cursor-pointer flex items-center justify-center
              ${isRecording ? "bg-red-600" : darkMode ? "bg-gray-700" : "bg-white"}`}
                        title={isRecording ? "إيقاف التسجيل" : "ابدأ التسجيل"}
                    >
                        {isRecording ? (
                            <Square className={darkMode ? "text-white" : "text-red-600"} />
                        ) : (
                            <Mic className={darkMode ? "text-white" : "text-gray-800"} />
                        )}
                    </button>

                    <input
                        type="text"
                        placeholder="Type your message"
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        onKeyDown={(e) => {
                            if (e.key === "Enter" && !e.shiftKey) {
                                e.preventDefault();
                                handleSendMessage();
                            }
                        }}
                        className={`flex-1 border ${darkMode ? "bg-gray-700 border-gray-600 text-white placeholder-gray-400" : "bg-white border-gray-300 text-gray-900"} rounded-full px-5 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent`}
                    />

                    <button
                        className="p-3 rounded-full transition-colors shadow-md cursor-pointer"
                        onClick={handleSendMessage}
                        disabled={loading || !input.trim()}
                        title="Send"
                    >
                        <Send className={darkMode ? "text-white" : "text-gray-800"} />
                    </button>
                </div>

                {localAudioUrl && (
                    <div className="mt-3 max-w-5xl mx-auto">
                        <audio src={localAudioUrl} controls />
                    </div>
                )}
            </div>
        </div>
    );
}

export default ChatInput;