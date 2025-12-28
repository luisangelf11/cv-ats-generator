import type { IResponseAPI } from "../interface/response";

type Props = {
    resumen: IResponseAPI | null;
    reset: () => void;
    firstName: string;
}

export default function SendedMessage({ resumen, reset, firstName }: Props) {
  return (
    <div className="flex flex-col items-center justify-center py-12 px-6 text-center animate-in fade-in zoom-in-95 duration-500">
      <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-green-50 ring-8 ring-green-50/50">
        <svg
          className="h-10 w-10 text-green-500"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={3}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M5 13l4 4L19 7"
          />
        </svg>
      </div>

      <h2 className="text-2xl font-light text-gray-800 tracking-tight">
        ¡Todo listo, {firstName}!
      </h2>

      <p className="mt-2 text-gray-500 max-w-xs mx-auto text-sm">
        Se ha creado tu CV en formato{" "}
        <span className="font-semibold text-gray-700">ATS Friendly</span>,
        optimizado para sistemas de selección.
      </p>

      <div className="mt-10 flex flex-col w-full gap-3 sm:flex-row sm:justify-center">
        <a
          href={resumen?.path}
          download
          className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-indigo-600 text-white rounded-xl font-medium hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-100 active:scale-95"
        >
          <svg
            className="w-5 h-5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M4 16v1a2 2 0 002 2h12a2 2 0 002-2v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
            />
          </svg>
          Descargar PDF
        </a>

        <button
          onClick={() => reset()}
          className="inline-flex items-center justify-center px-6 py-3 bg-white text-gray-600 border border-gray-200 rounded-xl font-medium hover:bg-gray-50 hover:text-gray-900 transition-all active:scale-95"
        >
          Generar otro
        </button>
      </div>

      <p className="mt-8 text-[11px] text-gray-400 uppercase tracking-widest">
        Tu perfil profesional está listo para el siguiente paso
      </p>
    </div>
  );
}
