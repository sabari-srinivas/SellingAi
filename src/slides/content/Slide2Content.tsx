import { useMemo } from "react";
import { ReactFlow, type Node } from "@xyflow/react";
import "@xyflow/react/dist/style.css";
import { layout, Banner } from "../styles/style2.bundle";

export default function Slide2Content() {
  // Layout tuned for ~1280–1366px wide canvas. Adjust numbers if needed.
  const C = {
    banner: { x: 160, y: 90, w: 960, h: 76 },

    // One long straight line under the banner
    line: { x: 200, y: 186, w: 880 },

    // Column centers for the 3 stages
    c1: 280,
    c2: 640,
    c3: 1000,

    // Dots on the long line (centered)
    dotY: 178, // line y - (dot size/2)
    dotSize: 16,

    // Headings & descriptions
    yHeading: 220,
    headingW: 220,
    headingH: 26,

    yDesc: 270,
    descW: 300,
    descH: 120,
  };

  const nodes: Node[] = useMemo(() => {
    const N: Node[] = [];

    // Banner
    N.push({
      id: "banner",
      position: { x: C.banner.x, y: C.banner.y },
      style: layout.bannerBox(C.banner.w, C.banner.h),
      data: { label: <Banner left="Industry Value Chains" right="Cross Industry Solutions" /> },
      draggable: false,
      connectable: false,
      selectable: false,
    });

    // One long straight line
    N.push({
      id: "long-line",
      position: { x: C.line.x, y: C.line.y },
      style: layout.nodeClear(C.line.w, 2),
      data: { label: layout.longLine(C.line.w) },
      draggable: false,
      connectable: false,
      selectable: false,
    });

    // helpers
    const dot = (id: string, cx: number) =>
      ({
        id,
        position: { x: cx - C.dotSize / 2, y: C.dotY },
        style: layout.nodeClear(C.dotSize, C.dotSize),
        data: { label: layout.dot },
        draggable: false,
        connectable: false,
        selectable: false,
      } as Node);

    const heading = (id: string, cx: number, text: string) =>
      ({
        id,
        position: { x: cx - C.headingW / 2, y: C.yHeading },
        style: layout.nodeClear(C.headingW, C.headingH),
        data: { label: <div style={{ ...layout.stageHeading, width: C.headingW }}>{text}</div> },
        draggable: false,
        connectable: false,
        selectable: false,
      } as Node);

    const desc = (id: string, cx: number, text: string) =>
      ({
        id,
        position: { x: cx - C.descW / 2, y: C.yDesc },
        style: layout.nodeClear(C.descW, C.descH),
        data: { label: <div style={layout.descCard}>{text}</div> },
        draggable: false,
        connectable: false,
        selectable: false,
      } as Node);

    // 3 dots only
    N.push(dot("dot-1", C.c1), dot("dot-2", C.c2), dot("dot-3", C.c3));

    // Stage headings
    N.push(
      heading("h1", C.c1, "Innovate with AI"),
      heading("h2", C.c2, "Build with AI"),
      heading("h3", C.c3, "Scale with AI")
    );

    // Descriptions
    N.push(
      desc(
        "d1",
        C.c1,
        "Taking AI close to customers with AI innovation Days at Customer locations, pace ports & India Delivery centers."
      ),
      desc("d2", C.c2, "Rapid Build – delivering business outcomes with AI in 8–12 weeks."),
      desc("d3", C.c3, "Help customers scale AI across the enterprise: AI Labs | AI Office | AI Platform.")
    );

    return N;
  }, []);

  const edges: never[] = []; // none (prevents handles)

  return (
    <div style={layout.container}>
      <div style={layout.shell}>
        <div style={layout.canvas}>
          {/* Top-left heading */}
          <div style={layout.titleTopLeft}>Making AI Real For Customers</div>

          {/* Hard-disable any default handles (failsafe) */}
          <style>{`
        .react-flow__handle { display: none !important; }
        .react-flow__attribution { display: none !important; }
      `}</style>

          <ReactFlow
            nodes={nodes}
            edges={edges}
            fitView
            fitViewOptions={{ padding: 0.08 }}
            nodesDraggable={false}
            nodesConnectable={false}
            elementsSelectable={false}
            panOnDrag={false}
            zoomOnScroll={false}
            zoomOnPinch={false}
            zoomOnDoubleClick={false}
            proOptions={{ hideAttribution: true }}
            style={{ background: "#fff" }}
          />
        </div>
      </div>
    </div>
  );
}
