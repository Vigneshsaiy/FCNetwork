export default function CitySidebar({ selectedCity, graph, onClose }) {
  if (!selectedCity || !graph) return null;

  const connections = graph.edges
    .filter(e => e[0] === selectedCity || e[1] === selectedCity)
    .map(e => ({
      to: e[0] === selectedCity ? e[1] : e[0],
      distance: e[2]?.distance
    }));

  return (
    <aside className="w-80 bg-white border rounded-lg p-4 shadow-xl h-fit sticky top-10">
      <div className="flex justify-between items-center mb-2">
        <h3 className="text-xl font-bold">{selectedCity}</h3>
        <button onClick={onClose} className="text-red-500 font-semibold">X</button>
      </div>

      <p className="text-gray-600 text-sm mb-3">
        {selectedCity} is an active aviation hub in the Indian domestic route network.
        Below are direct flight connections from this city.
      </p>

      <h4 className="font-semibold mb-2">✈ Connected Cities</h4>
      <ul className="space-y-2">
        {connections.map((c, i) => (
          <li key={i} className="bg-gray-100 p-2 rounded">
            <div className="font-medium">{c.to}</div>
            <div className="text-xs text-gray-500">Distance: {c.distance}</div>
          </li>
        ))}
      </ul>

      <div className="mt-4 pt-4 border-t">
        <p className="text-gray-700 text-sm">
          Connections: <strong>{connections.length}</strong>
        </p>
      </div>
    </aside>
  );
}
