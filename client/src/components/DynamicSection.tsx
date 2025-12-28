import { Plus, Trash2 } from "lucide-react";

interface DynamicSectionProps<T> {
  title: string;
  items: T[];
  onAdd: () => void;
  onRemove: (index: number) => void;
  renderInputs: (item: T, index: number) => React.ReactNode;
}

export default function DynamicSection<T>({
  title,
  items,
  onAdd,
  onRemove,
  renderInputs,
}: DynamicSectionProps<T>) {
  return (
    <section>
      <div className="flex justify-between items-center mb-6 border-l-2 border-indigo-500 pl-4">
        <h2 className="text-xs font-bold uppercase tracking-widest text-gray-800">
          {title}
        </h2>
        <button
          type="button"
          onClick={onAdd}
          className="text-white bg-indigo-500 hover:bg-indigo-600 p-1.5 rounded-lg transition-all"
        >
          <Plus size={16} />
        </button>
      </div>
      <div className="space-y-4">
        {items.map((item, index) => (
          <div
            key={index}
            className="relative group p-6 bg-gray-50/30 border border-gray-100 rounded-xl transition-all hover:bg-white hover:shadow-md hover:border-transparent"
          >
            <button
              type="button"
              onClick={() => onRemove(index)}
              className="absolute top-4 right-4 text-gray-300 hover:text-red-500 transition-colors cursor-pointer"
            >
              <Trash2 size={16} />
            </button>
            {renderInputs(item, index)}
          </div>
        ))}
        {items.length === 0 && (
          <p className="text-xs text-gray-400 italic text-center py-4 border border-dashed border-gray-200 rounded-xl">
            No se han agregado registros.
          </p>
        )}
      </div>
    </section>
  );
}