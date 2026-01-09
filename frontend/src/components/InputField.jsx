export default function InputField({ label, type, value, onChange }) {
    return (
      <div className="mb-4">
        <label className="block text-gray-600 mb-1">{label}</label>
        <input
          type={type}
          value={value}
          onChange={onChange}
          className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
        />
      </div>
    );
  }
  