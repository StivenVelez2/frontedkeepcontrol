import { useState } from "react"
import { Bot, AlertTriangle, ExternalLink, RefreshCw } from "lucide-react"

export default function AIAssistant() {
  const [iframeError, setIframeError] = useState(false)

  return (
    <div className="h-full flex flex-col space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-violet-600/15 border border-violet-600/20">
            <Bot className="w-5 h-5 text-violet-400" />
          </div>
          <div>
            <h2 className="text-lg font-semibold">Asistente IA</h2>
            <p className="text-sm text-gray-500">
              Consulta información del sistema con inteligencia artificial
            </p>
          </div>
        </div>
        <a
          href="http://localhost:8501"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-3 py-2 rounded-lg bg-white/[0.04] hover:bg-white/[0.08] text-sm text-gray-400 hover:text-gray-200 border border-gray-800/60 transition-colors"
        >
          <ExternalLink className="w-4 h-4" />
          Abrir en nueva pestaña
        </a>
      </div>

      <div className="flex-1 rounded-xl border border-gray-800/60 bg-[#0d0d15] overflow-hidden relative">
        {iframeError ? (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 p-6">
            <div className="p-4 rounded-full bg-amber-600/10 border border-amber-600/20">
              <AlertTriangle className="w-8 h-8 text-amber-400" />
            </div>
            <h3 className="text-lg font-semibold text-amber-400">
              Asistente no disponible
            </h3>
            <p className="text-sm text-gray-400 text-center max-w-md">
              No se puede conectar con el asistente IA en{" "}
              <code className="text-xs bg-white/[0.05] px-1.5 py-0.5 rounded">
                http://localhost:8501
              </code>
            </p>
            <div className="flex gap-3">
              <button
                onClick={() => setIframeError(false)}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-violet-600 hover:bg-violet-500 text-sm font-medium transition-colors"
              >
                <RefreshCw className="w-4 h-4" />
                Reintentar
              </button>
              <a
                href="http://localhost:8501"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-gray-800/60 hover:bg-white/5 text-sm font-medium transition-colors"
              >
                <ExternalLink className="w-4 h-4" />
                Abrir directamente
              </a>
            </div>
          </div>
        ) : (
          <>
            <div className="absolute top-3 left-3 z-10">
              <span className="text-[10px] text-gray-600 bg-[#0d0d15]/80 px-2 py-1 rounded border border-gray-800/40">
                Asistente IA — Keep Control
              </span>
            </div>
            <iframe
              src="http://localhost:8501"
              className="w-full h-full border-0"
              title="Asistente IA"
              onError={() => setIframeError(true)}
              allow="clipboard-read; clipboard-write"
            />
          </>
        )}
      </div>
    </div>
  )
}
