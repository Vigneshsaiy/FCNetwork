export default function TableView({ rows }) {
  if (!rows || rows.length === 0) return <p>No data</p>;
  const headers = Object.keys(rows[0]);
  return (
    <table className="w-full border mt-4">
      <thead>
        <tr>
          {headers.map(h => <th key={h} className="border p-2 bg-gray-200">{h}</th>)}
        </tr>
      </thead>
      <tbody>
        {rows.map((r, i) => (
          <tr key={i}>
            {headers.map(h => (
              <td key={h} className="border p-2">{r[h]}</td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}
