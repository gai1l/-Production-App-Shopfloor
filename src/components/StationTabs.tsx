interface Props {
  station: number;
  setStation: (value: number) => void;
}

export default function StationTabs({ station, setStation }: Props) {
  return (
    <div className="flex gap-3 mb-5 border-b border-slate-300 pb-2">
      {[1, 2, 3].map((s) => {
        const isActive = station === s;

        return (
          <button
            key={s}
            onClick={() => setStation(s)}
            className={`px-4 py-2 rounded-t-lg font-semibold text-sm transition
              ${
                isActive
                  ? "bg-blue-600 text-white shadow"
                  : "bg-gray-100 text-gray-600 hover:bg-gray-200"
              }`}
          >
            Station {s}
          </button>
        );
      })}
    </div>
  );
}
