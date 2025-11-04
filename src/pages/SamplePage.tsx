import { useDispatch, useSelector } from "react-redux";
import type { RootState } from "../store";
import { increment, decrement, reset } from "../store/counterSlice";

function MyButton({ title, onClick }: { title: string; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className="px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white font-medium rounded-md transition"
    >
      {title}
    </button>
  );
}

export default function SamplePage() {
  const dispatch = useDispatch();

  // ✅ Ambil nilai dari Redux
  const count = useSelector((state: RootState) => state.counter.value);

  return (
    <div className="min-h-screen flex flex-col justify-center items-center bg-gray-100">
      <h1 className="text-2xl font-bold text-gray-800 mb-4">
        Welcome to my app
      </h1>

      {/* Card */}
      <div className="bg-white shadow-md p-6 rounded-lg text-center">
        {/* Display Counter */}
        <p className="text-lg text-gray-600 mb-3">Nilai Counter:</p>
        <h2 className="text-4xl font-bold text-gray-800 mb-6">{count}</h2>

        {/* Buttons */}
        <div className="flex gap-3 justify-center">
          <MyButton title="Tambah" onClick={() => dispatch(increment())} />
          <MyButton title="Kurang" onClick={() => dispatch(decrement())} />
          <MyButton title="Reset" onClick={() => dispatch(reset())} />
        </div>
      </div>
    </div>
  );
}
