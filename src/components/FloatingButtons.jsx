export default function FloatingButtons() {
  return (
    <div className="fixed bottom-5 right-5 flex flex-col gap-3 z-50">
      <a
        href="https://m.me/61578299602971"
        target="_blank"
        rel="noopener noreferrer"
        className="w-16 h-16 bg-blue-500 hover:bg-blue-600 rounded-full flex items-center justify-center text-3xl shadow-lg transition-all duration-300 hover:scale-110"
        title="Chat on Messenger"
      >
        💬
      </a>
      <a
        href="viber://chat?number=639075388018"
        className="w-16 h-16 bg-purple-600 hover:bg-purple-700 rounded-full flex items-center justify-center text-3xl shadow-lg transition-all duration-300 hover:scale-110"
        title="Chat on Viber"
      >
        📞
      </a>
    </div>
  )
}
