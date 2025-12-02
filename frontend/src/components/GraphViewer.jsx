import { useEffect, useMemo, useRef } from "react";
import ForceGraph2D from "react-force-graph-2d";

export default function GraphViewer({ graph, onSelectCity }) {
  const fgRef = useRef(null);
  const containerRef = useRef(null);

  const nodes = useMemo(() => graph?.nodes?.map((id) => ({ id })) || [], [graph]);
  const links = useMemo(() => {
    if (!graph?.edges) return [];
    return graph.edges.map((edge, i) => ({
      source: edge.source,
      target: edge.destination,
      distance: edge.distance ?? 1,
      price: edge.price,
      duration: edge.duration,
      airlines: edge.airlines,
      frequency: edge.frequency,
      id: `link-${i}`,
    }));
  }, [graph]);

  // 🔥 Auto fit graph to screen
  useEffect(() => {
    if (fgRef.current) {
      const timeout = setTimeout(() => {
        fgRef.current.zoomToFit(400, 80);
      }, 500);
      return () => clearTimeout(timeout);
    }
  }, [nodes, links]);

  return (
    <div
      ref={containerRef}
      style={{
        position: "relative",
        width: "100%",
        height: "600px",
        border: "1px solid #ddd",
        borderRadius: 8,
        overflow: "hidden",
      }}
    >
      <ForceGraph2D
        ref={fgRef}
        graphData={{ nodes, links }}
        nodeLabel={(node) => `${node.id}`}
        nodeAutoColorBy="id"
        nodeCanvasObjectMode={() => "before"}
        nodeCanvasObject={(node, ctx, globalScale) => {
          const label = node.id;
          const fontSize = 12 / globalScale;
          ctx.font = `${fontSize}px Sans-Serif`;
          ctx.fillStyle = "black";
          ctx.textAlign = "center";
          ctx.textBaseline = "middle";
          ctx.fillText(label, node.x, node.y + 10);
        }}
        linkLabel={null}
        linkWidth={3}
        linkDirectionalParticles={0}
        onNodeClick={(node) => onSelectCity(node.id)}
        cooldownTicks={0}
      />
    </div>
  );
}
