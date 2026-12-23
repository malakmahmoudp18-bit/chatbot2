
"use client"

import { useRef, useState, type FormEvent } from "react"

const VODAFONE_LOGO =
  "https://www.vodafone.co.uk/newscentre/wp-content/uploads/2021/09/7343_New_VF_Icon_RGB_WHITE_ORIGINAL.png"

const suggestions = [
  "What can you help me with?",
  "What is the purpose of Streams?",
  "What can I do in Scripts Configuration?",
  "What's the difference between Campaigns and Trigger Dispatching?"
]

function VodafoneLogo({ size = 32 }: { size?: number }) {
  return (
    <img
      src={VODAFONE_LOGO}
      alt="Vodafone logo"
      width={size}
      height={size}
      className="object-contain shrink-0"
    />
  )
}

export default function Page() {
  const [messages, setMessages] = useState<
    { role: string; text: string }[]
  >([
    {
      role: "assistant",
      text: "Hello! Welcome to the Business Platform Assistant. I'm here to help you understand the platform, its features, and its available functions. What would you like to know?"
    }
  ])

  const [question, setQuestion] = useState("")
  const [loading, setLoading] = useState(false)
  const [isOpen, setIsOpen] = useState(true)

  const inputRef = useRef<HTMLInputElement>(null)
  const chatRef = useRef<HTMLDivElement>(null)

  async function sendQuestion(userQuestion: string) {
    if (!userQuestion.trim() || loading) return

    setMessages(prev => [
      ...prev,
      { role: "user", text: userQuestion }
    ])

    setQuestion("")
    setLoading(true)

    try {
      const response = await fetch("http://127.0.0.1:5000/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ question: userQuestion })
      })

      if (!response.ok) {
        throw new Error("Server error")
      }

      const data = await response.json()

      setMessages(prev => [
        ...prev,
        { role: "assistant", text: data.answer }
      ])

    } catch {
      setMessages(prev => [
        ...prev,
        {
          role: "assistant",
          text: "Sorry, something went wrong. Please try again."
        }
      ])
    } finally {
      setLoading(false)

      setTimeout(() => {
        chatRef.current?.scrollTo({
          top: chatRef.current.scrollHeight,
          behavior: "smooth"
        })
      }, 100)
    }
  }

  function handleSend(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    sendQuestion(question)
  }

  return (
    <div className="min-h-screen bg-[#F4F4F4] flex items-center justify-center p-4">

      {isOpen ? (
        <div className="w-full max-w-[620px] h-[680px] max-h-[85vh] min-h-[480px] bg-white rounded-[24px] shadow-xl border border-gray-200 overflow-hidden flex flex-col">

          {/* HEADER */}

          <header className="bg-[#E60000] text-white px-5 py-5 flex items-center gap-4 shrink-0">

            <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center shrink-0 overflow-hidden">
              <VodafoneLogo size={38} />
            </div>

            <div className="flex-1 min-w-0">
              <h1 className="font-bold text-lg sm:text-xl">
                Vodafone Business Assistant
              </h1>

              <p className="text-xs text-red-100 mt-1">
                Business Platform Support
              </p>
            </div>

            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="text-white text-3xl leading-none hover:bg-red-700 rounded-lg w-10 h-10 transition"
              aria-label="Close chat"
            >
              ×
            </button>

          </header>

          {/* CHAT CONTENT */}

          <div
            ref={chatRef}
            className="flex-1 overflow-y-auto px-5 sm:px-7 py-6 space-y-6 bg-white"
          >

            {messages.map((message, index) => (
              <div
                key={index}
                className={`flex gap-3 ${
                  message.role === "user"
                    ? "justify-end"
                    : "justify-start"
                }`}
              >

                {message.role === "assistant" && (
                  <div className="w-9 h-9 flex items-center justify-center shrink-0 self-end">
                    <VodafoneLogo size={30} />
                  </div>
                )}

                <div
                  className={`px-4 py-3 rounded-2xl max-w-[85%] text-sm sm:text-base leading-relaxed whitespace-pre-wrap ${
                    message.role === "user"
                      ? "bg-red-600 text-white rounded-br-sm"
                      : "bg-[#F5F5F5] text-gray-800 rounded-bl-sm"
                  }`}
                >
                  {message.text}
                </div>

              </div>
            ))}

            {messages.length === 1 && (
              <div className="ml-11 space-y-3">

                <p className="text-sm text-gray-600 mb-3">
                  Here are a few things you can ask:
                </p>

                {suggestions.map((suggestion, index) => (
                  <button
                    key={index}
                    type="button"
                    disabled={loading}
                    onClick={() => sendQuestion(suggestion)}
                    className="w-full flex items-center justify-between gap-3 text-left px-4 py-4 bg-white border border-gray-200 rounded-xl hover:border-red-400 hover:bg-red-50 transition group disabled:opacity-50"
                  >
                    <span className="text-sm text-gray-700">
                      {suggestion}
                    </span>

                    <span className="text-[#E60000] text-xl shrink-0">
                      ›
                    </span>
                  </button>
                ))}

              </div>
            )}

            {loading && (
              <div className="flex items-center gap-2 ml-11 text-sm text-gray-400">
                <span className="animate-pulse">●</span>
                Assistant is typing...
              </div>
            )}

          </div>

          {/* INPUT */}

          <form
            onSubmit={handleSend}
            className="px-4 sm:px-6 py-4 border-t border-gray-100 bg-white shrink-0"
          >

            <div className="flex items-center gap-3">

              <input
                ref={inputRef}
                type="text"
                value={question}
                onChange={e => setQuestion(e.target.value)}
                placeholder="Ask me anything about the platform..."
                className="flex-1 min-w-0 border border-gray-200 rounded-xl px-4 py-4 text-sm outline-none focus:border-red-500 transition"
              />

              <button
                type="submit"
                disabled={loading || !question.trim()}
                className="w-14 h-14 shrink-0 bg-[#E60000] hover:bg-red-700 text-white rounded-xl flex items-center justify-center text-2xl transition disabled:opacity-40"
                aria-label="Send message"
              >
                ➤
              </button>

            </div>

            <p className="text-center text-xs text-gray-400 mt-4">
              Vodafone Business Platform Assistant
            </p>

          </form>

        </div>

      ) : (

        <button
          type="button"
          onClick={() => setIsOpen(true)}
          className="bg-[#E60000] text-white px-6 py-4 rounded-full shadow-lg hover:bg-red-700 transition flex items-center gap-3"
        >
          <VodafoneLogo size={28} />

          <span className="font-semibold text-sm">
            Chat with Vodafone Assistant
          </span>
        </button>

      )}

    </div>
  )
}
