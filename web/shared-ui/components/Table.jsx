export default function Table({ columns = [], data = [] }) {
  return (
    <div className="w-full overflow-x-auto rounded-lg border border-zinc-200 bg-white">
      <table className="w-full text-left text-sm">
        <thead className="bg-zinc-50 text-xs font-medium uppercase tracking-wider text-zinc-600">
          <tr>
            {columns.map((column) => (
              <th key={column.key} className="px-4 py-3">
                {column.label}
              </th>
            ))}
          </tr>
        </thead>

        <tbody>
          {data.length > 0 ? (
            data.map((row, index) => (
              <tr
                key={row.id || index}
                className="border-t border-zinc-200 text-zinc-800 hover:bg-zinc-50/60"
              >
                {columns.map((column) => (
                  <td key={column.key} className="px-4 py-3">
                    {row[column.key] ?? "-"}
                  </td>
                ))}
              </tr>
            ))
          ) : (
            <tr>
              <td
                colSpan={columns.length || 1}
                className="px-4 py-8 text-center text-zinc-500"
              >
                No records found
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
