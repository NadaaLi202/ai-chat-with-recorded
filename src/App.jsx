// import React, { useState } from "react";
// import Header from "./components/Header.jsx";
// import ChatMessage from "./components/ChatMessage.jsx";
// import { formatTime, getRandomResponse } from "../utils/chatUtils.js";
// import LoadingIndicator from "./components/LoadingIndicator.jsx";
// import ChatInput from "./components/ChatInput.jsx";
// import { generateContent } from "./Services/geminiApi.js"

// function App() {

//   const [darkMode, setDarkMode] = useState(false);
//   const [isLoading, setIsLoading] = useState(false);
//   const [input, setinput] = useState("");
//   const [messages, setMessages] = useState([{
//     id: 1,
//     text: "Hello, how can I help you today?",
//     sender: "bot",
//     timestamp: new Date(),
//   }])

//   const toggleDarkMode = () => {
//     setDarkMode(!darkMode);
//   };

//   const handleSendMessage = async () => {
//     if (!input.trim()) return;

//     const messageText = input;

//     const userMessage = {
//       id: Date.now().toString(),
//       text: messageText,
//       sender: "user",
//       timestamp: new Date(),
//     };
//     setMessages((prev) => [...prev, userMessage]);
//     setinput("");
//     setIsLoading(true);

//     setTimeout(async () => {
//       try {
//         const botText = await generateContent(messageText);

//         const botMessage = {
//           id: (Date.now() + 1).toString(),
//           text: botText,
//           sender: "bot",
//           timestamp: new Date(),
//         };

//         setMessages((prev) => [...prev, botMessage]);
//       } catch (err) {
//         console.error(err);
//         const errorMessage = {
//           id: (Date.now() + 2).toString(),
//           text: "Failed to get response from API.",
//           sender: "bot",
//           timestamp: new Date(),
//         };
//         setMessages((prev) => [...prev, errorMessage]);
//       } finally {
//         setIsLoading(false);
//       }
//     }, 1500);
//   };

//   return (
//     <div className="flex flex-col h-screen">
//       <Header toggleDarkMode={toggleDarkMode} darkMode={darkMode} />
//       <div className="flex-1 overflow-y-auto p-4 md:p-6">
//         <div className="max-w-5xl mx-auto space-y-4">
//           {messages.map((message) => {
//             return (
//               <ChatMessage
//                 key={message.id}
//                 darkMode={darkMode}
//                 messages={message}
//                 formatTime={formatTime}
//               />
//             );
//           })}
//           {isLoading && <LoadingIndicator darkMode={darkMode} />}
//         </div>
//       </div>
//       <ChatInput
//         darkMode={darkMode}
//         input={input}
//         setinput={setinput}
//         loading={isLoading}
//         handleSendMessage={handleSendMessage}
//       />
//     </div>
//   );
// }

// export default App;







import React, { useState } from "react";
import Header from "./components/Header.jsx";
import ChatMessage from "./components/ChatMessage.jsx";
import { formatTime } from "../utils/chatUtils.js";
import LoadingIndicator from "./components/LoadingIndicator.jsx";
import ChatInput from "./components/ChatInput.jsx";
import { generateContent } from "./Services/geminiApi.js"

function App() {
  const [darkMode, setDarkMode] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [input, setInput] = useState("");

  const [messages, setMessages] = useState([{
    id: 1,
    text: "Hello, how can I help you today?",
    sender: "bot",
    timestamp: new Date(),
  }]);

  const toggleDarkMode = () => setDarkMode(!darkMode);

  const handleSendMessage = async () => {
    if (!input.trim()) return;

    const userMessage = {
      id: Date.now().toString(),
      text: input,
      sender: "user",
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMessage]);
    setInput("");
    setIsLoading(true);

    try {
      const botText = await generateContent(userMessage.text);

      const botMessage = {
        id: (Date.now() + 1).toString(),
        text: botText,
        sender: "bot",
        timestamp: new Date(),
      };

      setMessages(prev => [...prev, botMessage]);
    } catch (err) {
      console.error("API Error:", err);
      const errorMessage = {
        id: (Date.now() + 2).toString(),
        text: "Failed to get response from API.",
        sender: "bot",
        timestamp: new Date(),
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSendVoice = async (blob) => {
    if (!blob) return;
    setIsLoading(true);

    try {
      // استخدام الرابط المحلي مباشرة - هذا هو الحل!
      const localAudioUrl = URL.createObjectURL(blob);

      const voiceMessage = {
        id: (Date.now() + 5).toString(),
        text: "🎤 Voice message",
        audioUrl: localAudioUrl,
        sender: "user",
        timestamp: new Date(),
      };

      setMessages(prev => [...prev, voiceMessage]);
      console.log("Voice message added successfully");

      // إضافة رد من الذكاء الاصطناعي
      try {
        const botResponse = await generateContent("The user sent a voice message. Please respond naturally and helpfully. If you need to know the content, say you received a voice message but cannot process audio yet.");
        const botMessage = {
          id: (Date.now() + 6).toString(),
          text: botResponse,
          sender: "bot",
          timestamp: new Date(),
        };
        setMessages(prev => [...prev, botMessage]);
      } catch (apiError) {
        console.error("AI response error:", apiError);

        // رد افتراضي إذا فشل الرد من الذكاء الاصطناعي
        const defaultResponse = {
          id: (Date.now() + 7).toString(),
          text: "I received your voice message! How can I help you further?",
          sender: "bot",
          timestamp: new Date(),
        };
        setMessages(prev => [...prev, defaultResponse]);
      }

    } catch (err) {
      console.error("Error handling voice message:", err);
      const errorMessage = {
        id: (Date.now() + 8).toString(),
        text: "Failed to process voice message. Please try again.",
        sender: "bot",
        timestamp: new Date(),
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className={`flex flex-col h-screen ${darkMode ? "bg-gray-900" : "bg-gray-50"}`}>
      <Header toggleDarkMode={toggleDarkMode} darkMode={darkMode} />
      <div className="flex-1 overflow-y-auto p-4 md:p-6">
        <div className="max-w-5xl mx-auto space-y-4">
          {messages.map(msg => (
            <ChatMessage
              key={msg.id}
              messages={msg}
              darkMode={darkMode}
              formatTime={formatTime}
            />
          ))}
          {isLoading && <LoadingIndicator darkMode={darkMode} />}
        </div>
      </div>
      <ChatInput
        darkMode={darkMode}
        input={input}
        setInput={setInput}
        loading={isLoading}
        handleSendMessage={handleSendMessage}
        onSendVoice={handleSendVoice}
      />
    </div>
  );
}

export default App;











