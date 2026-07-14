import ReactFlow, { Background, Controls } from "reactflow";
import "reactflow/dist/style.css";

export default function GraphCanvas({ nodes, edges }) {
  return (
    <div className="h-[400px] rounded-xl overflow-hidden border border-white/10">
      <ReactFlow nodes={nodes} edges={edges}>
        <Background />
        <Controls />
      </ReactFlow>
    </div>
  );
}