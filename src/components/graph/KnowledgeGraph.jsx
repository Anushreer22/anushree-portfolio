import { useEffect, useRef, useState, useMemo, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import * as d3 from 'd3';
import { ZoomIn, ZoomOut, RotateCcw, ArrowUpRight, Network } from 'lucide-react';
import { engineeringGraphData } from '../../data/engineering-graph';

const CATEGORY_COLORS = {
  core: { fill: '#16A078', stroke: '#5CE0AD', text: '#090D12', label: 'Core Identity' },
  technology: { fill: '#111923', stroke: '#5CE0AD', text: '#F2F5F4', label: 'Technologies' },
  project: { fill: '#151E27', stroke: '#16A078', text: '#F2F5F4', label: 'Projects' },
  contribution: { fill: '#111923', stroke: '#38bdf8', text: '#F2F5F4', label: 'Contributions' },
};

export default function KnowledgeGraph({ reducedMotion = false, compact = false }) {
  const svgRef = useRef(null);
  const zoomBehaviorRef = useRef(null);
  const navigate = useNavigate();

  const [categoryFilter, setCategoryFilter] = useState('all');
  const [selectedNodeId, setSelectedNodeId] = useState('anushree');
  const [hoveredNodeId, setHoveredNodeId] = useState(null);

  const activeFocusId = hoveredNodeId || selectedNodeId;

  const { visibleNodes, visibleLinks } = useMemo(() => {
    const filteredNodes = engineeringGraphData.nodes.filter((n) => {
      if (categoryFilter === 'all') return true;
      if (n.category === 'core') return true;
      return n.category === categoryFilter;
    });
    const allowedIds = new Set(filteredNodes.map((n) => n.id));
    const filteredLinks = engineeringGraphData.links.filter(
      (l) => allowedIds.has(l.source.id || l.source) && allowedIds.has(l.target.id || l.target)
    );
    return {
      visibleNodes: filteredNodes.map((n) => ({ ...n })),
      visibleLinks: filteredLinks.map((l) => ({
        source: typeof l.source === 'object' ? l.source.id : l.source,
        target: typeof l.target === 'object' ? l.target.id : l.target,
        type: l.type,
      })),
    };
  }, [categoryFilter]);

  const selectedNode = useMemo(
    () => engineeringGraphData.nodes.find((n) => n.id === selectedNodeId) || engineeringGraphData.nodes[0],
    [selectedNodeId]
  );

  const neighborMap = useMemo(() => {
    const map = new Map();
    visibleNodes.forEach((n) => map.set(n.id, new Set([n.id])));
    visibleLinks.forEach((l) => {
      if (map.has(l.source)) map.get(l.source).add(l.target);
      if (map.has(l.target)) map.get(l.target).add(l.source);
    });
    return map;
  }, [visibleNodes, visibleLinks]);

  const handleZoomIn = useCallback(() => {
    if (!svgRef.current || !zoomBehaviorRef.current) return;
    d3.select(svgRef.current).transition().duration(200).call(zoomBehaviorRef.current.scaleBy, 1.25);
  }, []);

  const handleZoomOut = useCallback(() => {
    if (!svgRef.current || !zoomBehaviorRef.current) return;
    d3.select(svgRef.current).transition().duration(200).call(zoomBehaviorRef.current.scaleBy, 0.8);
  }, []);

  const handleResetView = useCallback(() => {
    if (!svgRef.current || !zoomBehaviorRef.current) return;
    d3.select(svgRef.current).transition().duration(250).call(zoomBehaviorRef.current.transform, d3.zoomIdentity);
    setSelectedNodeId('anushree');
  }, []);

  useEffect(() => {
    const svgEl = svgRef.current;
    if (!svgEl) return;

    const width = 820;
    const height = compact ? 420 : 540;

    const svg = d3.select(svgEl);
    svg.selectAll('*').remove();

    const gRoot = svg.append('g').attr('class', 'graph-root');

    const zoom = d3
      .zoom()
      .scaleExtent([0.45, 2.4])
      .on('zoom', (event) => {
        gRoot.attr('transform', event.transform);
      });

    zoomBehaviorRef.current = zoom;
    svg.call(zoom);

    const simulation = d3
      .forceSimulation(visibleNodes)
      .force(
        'link',
        d3
          .forceLink(visibleLinks)
          .id((d) => d.id)
          .distance((d) => (d.type === 'core-tech' ? 125 : 105))
          .strength(0.65)
      )
      .force('charge', d3.forceManyBody().strength(-330))
      .force('center', d3.forceCenter(width / 2, height / 2))
      .force('collision', d3.forceCollide().radius((d) => (d.category === 'core' ? 46 : 34)));

    // Settle positions immediately so layout is crisp on render
    simulation.tick(180);
    simulation.stop();

    const linkGroup = gRoot
      .append('g')
      .attr('class', 'links')
      .selectAll('line')
      .data(visibleLinks)
      .join('line')
      .attr('x1', (d) => d.source.x)
      .attr('y1', (d) => d.source.y)
      .attr('x2', (d) => d.target.x)
      .attr('y2', (d) => d.target.y)
      .attr('stroke', '#26332F')
      .attr('stroke-width', 1.5)
      .attr('stroke-dasharray', reducedMotion ? 'none' : '4 3');

    const nodeGroup = gRoot
      .append('g')
      .attr('class', 'nodes')
      .selectAll('g')
      .data(visibleNodes)
      .join('g')
      .attr('transform', (d) => `translate(${d.x},${d.y})`)
      .attr('cursor', 'pointer')
      .on('mouseenter', (_, d) => setHoveredNodeId(d.id))
      .on('mouseleave', () => setHoveredNodeId(null))
      .on('click', (_, d) => setSelectedNodeId(d.id))
      .call(
        d3
          .drag()
          .on('drag', (event, d) => {
            d.x = event.x;
            d.y = event.y;
            d3.select(event.sourceEvent.target.closest('g')).attr('transform', `translate(${d.x},${d.y})`);
            linkGroup
              .filter((l) => l.source.id === d.id || l.target.id === d.id)
              .attr('x1', (l) => l.source.x)
              .attr('y1', (l) => l.source.y)
              .attr('x2', (l) => l.target.x)
              .attr('y2', (l) => l.target.y);
          })
      );

    nodeGroup
      .append('circle')
      .attr('r', (d) => (d.category === 'core' ? 28 : d.category === 'project' ? 19 : 15))
      .attr('fill', (d) => CATEGORY_COLORS[d.category]?.fill || '#111923')
      .attr('stroke', (d) => CATEGORY_COLORS[d.category]?.stroke || '#16A078')
      .attr('stroke-width', (d) => (d.category === 'core' ? 2.5 : 1.75));

    nodeGroup
      .append('text')
      .text((d) => d.name)
      .attr('text-anchor', 'middle')
      .attr('dy', (d) => (d.category === 'core' ? 4 : 30))
      .attr('fill', (d) => (d.category === 'core' ? '#090D12' : '#F2F5F4'))
      .attr('font-family', 'JetBrains Mono, monospace')
      .attr('font-size', (d) => (d.category === 'core' ? '10px' : '10.5px'))
      .attr('font-weight', (d) => (d.category === 'core' ? '700' : '500'));

    return () => {
      simulation.stop();
    };
  }, [visibleNodes, visibleLinks, reducedMotion, compact]);

  // Highlight active node & connected edges without rebuilding simulation
  useEffect(() => {
    const svg = d3.select(svgRef.current);
    if (svg.empty()) return;

    const neighbors = neighborMap.get(activeFocusId) || new Set([activeFocusId]);

    svg
      .selectAll('.links line')
      .attr('stroke', (d) => {
        const sId = d.source.id || d.source;
        const tId = d.target.id || d.target;
        return sId === activeFocusId || tId === activeFocusId ? '#5CE0AD' : '#26332F';
      })
      .attr('stroke-opacity', (d) => {
        const sId = d.source.id || d.source;
        const tId = d.target.id || d.target;
        return sId === activeFocusId || tId === activeFocusId ? 0.95 : 0.3;
      })
      .attr('stroke-width', (d) => {
        const sId = d.source.id || d.source;
        const tId = d.target.id || d.target;
        return sId === activeFocusId || tId === activeFocusId ? 2.2 : 1.2;
      });

    svg
      .selectAll('.nodes g')
      .attr('opacity', (d) => (neighbors.has(d.id) ? 1 : 0.3))
      .select('circle')
      .attr('stroke-width', (d) => (d.id === activeFocusId ? 3.2 : d.category === 'core' ? 2.5 : 1.6));
  }, [activeFocusId, neighborMap]);

  const relatedNodes = useMemo(() => {
    const set = neighborMap.get(selectedNode.id) || new Set();
    return engineeringGraphData.nodes.filter((n) => n.id !== selectedNode.id && set.has(n.id));
  }, [selectedNode, neighborMap]);

  return (
    <div className="space-y-4">
      {/* Controls Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filter graph nodes">
          {[
            ['all', 'All Nodes'],
            ['technology', 'Technologies'],
            ['project', 'Projects'],
            ['contribution', 'Contributions'],
          ].map(([key, label]) => (
            <button
              key={key}
              type="button"
              onClick={() => setCategoryFilter(key)}
              className={`font-mono text-[11px] px-2.5 py-1 rounded-md border transition-colors ${
                categoryFilter === key
                  ? 'bg-[#16A078] text-[#090D12] border-[#16A078] font-semibold'
                  : 'bg-[#111923] text-[#A6B6B0] border-[#26332F] hover:border-[#16A078]'
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={handleZoomIn}
            aria-label="Zoom in"
            className="p-1.5 rounded-lg bg-[#111923] border border-[#26332F] hover:border-[#5CE0AD] text-[#A6B6B0] hover:text-[#F2F5F4]"
          >
            <ZoomIn size={15} />
          </button>
          <button
            type="button"
            onClick={handleZoomOut}
            aria-label="Zoom out"
            className="p-1.5 rounded-lg bg-[#111923] border border-[#26332F] hover:border-[#5CE0AD] text-[#A6B6B0] hover:text-[#F2F5F4]"
          >
            <ZoomOut size={15} />
          </button>
          <button
            type="button"
            onClick={handleResetView}
            aria-label="Reset graph view"
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-[#111923] border border-[#26332F] hover:border-[#5CE0AD] font-mono text-[11px] text-[#A6B6B0] hover:text-[#F2F5F4]"
          >
            <RotateCcw size={13} /> Reset
          </button>
        </div>
      </div>

      {/* Main Graph + Node Inspector */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2 rounded-xl bg-[#090D12] border border-[#26332F] overflow-hidden relative">
          <svg
            ref={svgRef}
            viewBox={`0 0 820 ${compact ? 420 : 540}`}
            className="w-full h-[320px] sm:h-[420px] lg:h-[480px] touch-pan-y select-none"
            role="img"
            aria-label="Interactive Engineering Knowledge Graph"
          />
          <div className="absolute bottom-2.5 left-3 font-mono text-[10px] text-[#6E7E78] pointer-events-none">
            Drag nodes · Scroll to zoom · Click to inspect
          </div>
        </div>

        {/* Node Details Inspector */}
        <aside className="rounded-xl bg-[#111923] border border-[#26332F] p-5 flex flex-col justify-between space-y-4">
          <div className="space-y-3">
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-[10px] uppercase tracking-wider px-2 py-0.5 rounded bg-[#16A078]/15 border border-[#16A078]/40 text-[#5CE0AD]">
                {CATEGORY_COLORS[selectedNode.category]?.label || selectedNode.category}
              </span>
              <Network size={15} className="text-[#5CE0AD]" />
            </div>

            <h3 className="font-heading text-xl font-bold text-[#F2F5F4]">
              {selectedNode.name}
            </h3>

            <p className="text-xs sm:text-sm text-[#A6B6B0] leading-relaxed">
              {selectedNode.description}
            </p>

            {relatedNodes.length > 0 && (
              <div className="pt-2 space-y-2">
                <div className="font-mono text-[10px] uppercase tracking-wider text-[#6E7E78]">
                  Connected Nodes ({relatedNodes.length})
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {relatedNodes.map((rel) => (
                    <button
                      key={rel.id}
                      type="button"
                      onClick={() => setSelectedNodeId(rel.id)}
                      className="font-mono text-[11px] px-2 py-1 rounded bg-[#090D12] border border-[#26332F] hover:border-[#5CE0AD] text-[#F2F5F4] transition-colors"
                    >
                      {rel.name}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {selectedNode.destinationUrl && (
            <button
              type="button"
              onClick={() => navigate(selectedNode.destinationUrl)}
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-[#16A078] hover:bg-[#1bb589] text-[#090D12] font-mono text-xs font-semibold transition-colors"
            >
              <span>
                {selectedNode.category === 'project'
                  ? 'Open Case Study'
                  : selectedNode.category === 'contribution'
                  ? 'Open Command Center'
                  : 'Open Profile'}
              </span>
              <ArrowUpRight size={14} />
            </button>
          )}
        </aside>
      </div>

      {/* Accessible Keyboard Node Directory */}
      <div className="rounded-xl bg-[#111923]/60 border border-[#26332F] p-3">
        <div className="font-mono text-[10px] text-[#6E7E78] mb-2">
          KEYBOARD NODE SELECTOR
        </div>
        <div className="flex flex-wrap gap-1.5">
          {visibleNodes.map((n) => (
            <button
              key={n.id}
              type="button"
              onClick={() => setSelectedNodeId(n.id)}
              className={`font-mono text-[11px] px-2 py-0.5 rounded border transition-colors ${
                selectedNodeId === n.id
                  ? 'bg-[#5CE0AD] text-[#090D12] border-[#5CE0AD] font-semibold'
                  : 'bg-[#090D12] border-[#26332F] text-[#A6B6B0] hover:text-[#F2F5F4]'
              }`}
            >
              {n.name}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
