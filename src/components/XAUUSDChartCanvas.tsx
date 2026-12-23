import { useEffect, useRef, useState } from 'react';
import type { Candle, ChartZone, DrawnLine, StructureMarker } from '../types';
import { formatPrice } from '../lib/calculations';

interface XAUUSDChartCanvasProps {
  candles: Candle[];
  zones: ChartZone[];
  structureMarkers: StructureMarker[];
  drawnLines: DrawnLine[];
  showSR: boolean;
  showOB: boolean;
  showFVG: boolean;
  showLiquidity: boolean;
  showStructure: boolean;
  drawMode: boolean;
  dataLabel: string;
  onAddLine: (price: number) => void;
  onHoverCandle?: (candle: Candle | null) => void;
}

export function XAUUSDChartCanvas({
  candles,
  zones,
  structureMarkers,
  drawnLines,
  showSR,
  showOB,
  showFVG,
  showLiquidity,
  showStructure,
  drawMode,
  dataLabel,
  onAddLine,
  onHoverCandle,
}: XAUUSDChartCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [size, setSize] = useState({ width: 800, height: 380 });
  const [crosshair, setCrosshair] = useState<{ x: number; y: number; price: number; index: number } | null>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const updateSize = () => {
      const rect = el.getBoundingClientRect();
      const w = Math.max(300, Math.floor(rect.width));
      const h = w < 520 ? 300 : 390;
      setSize({ width: w, height: h });
    };
    updateSize();
    const ro = new ResizeObserver(updateSize);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const padLeft = 14;
  const padRight = 68;
  const padTop = 26;
  const padBottom = 34;

  const minPriceRaw = Math.min(...candles.map((c) => c.low), ...drawnLines.map((l) => l.price));
  const maxPriceRaw = Math.max(...candles.map((c) => c.high), ...drawnLines.map((l) => l.price));
  const rangePad = Math.max(2, (maxPriceRaw - minPriceRaw) * 0.12);
  const minPrice = minPriceRaw - rangePad;
  const maxPrice = maxPriceRaw + rangePad;
  const priceSpan = Math.max(1, maxPrice - minPrice);

  const plotW = Math.max(100, size.width - padLeft - padRight);
  const plotH = Math.max(100, size.height - padTop - padBottom);
  const stepX = plotW / Math.max(1, candles.length);

  const yForPrice = (price: number) => padTop + ((maxPrice - price) / priceSpan) * plotH;
  const priceForY = (y: number) => maxPrice - ((y - padTop) / plotH) * priceSpan;
  const xForIndex = (idx: number) => padLeft + stepX * idx + stepX / 2;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = size.width * dpr;
    canvas.height = size.height * dpr;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    // Background
    ctx.fillStyle = '#0B0F17';
    ctx.fillRect(0, 0, size.width, size.height);

    // Horizontal gridlines & price labels
    const gridRows = 5;
    ctx.font = '11px "JetBrains Mono", monospace';
    ctx.textBaseline = 'middle';
    for (let i = 0; i <= gridRows; i++) {
      const price = minPrice + (priceSpan * i) / gridRows;
      const y = yForPrice(price);
      ctx.strokeStyle = '#18202E';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(padLeft, y);
      ctx.lineTo(size.width - padRight, y);
      ctx.stroke();

      ctx.fillStyle = '#7C8A9E';
      ctx.textAlign = 'left';
      ctx.fillText(price.toFixed(2), size.width - padRight + 8, y);
    }

    // Zones (OB, FVG, Liquidity, S&R)
    zones.forEach((z) => {
      if (z.type === 'SR' && !showSR) return;
      if ((z.type === 'OB_BULL' || z.type === 'OB_BEAR') && !showOB) return;
      if ((z.type === 'FVG_BULL' || z.type === 'FVG_BEAR') && !showFVG) return;
      if ((z.type === 'LIQ_HIGH' || z.type === 'LIQ_LOW') && !showLiquidity) return;

      const x1 = Math.max(padLeft, padLeft + z.startIndex * stepX);
      const x2 = Math.min(size.width - padRight, padLeft + (z.endIndex + 1) * stepX);
      const y1 = yForPrice(z.topPrice);
      const y2 = yForPrice(z.bottomPrice);
      const h = Math.max(6, y2 - y1);

      let fill = 'rgba(212,175,55,0.14)';
      let stroke = 'rgba(212,175,55,0.55)';
      let labelColor = '#F2D675';

      if (z.type === 'OB_BULL' || z.type === 'FVG_BULL') {
        fill = z.type === 'OB_BULL' ? 'rgba(34,160,107,0.18)' : 'rgba(34,160,107,0.10)';
        stroke = 'rgba(34,160,107,0.55)';
        labelColor = '#6EE7B7';
      } else if (z.type === 'OB_BEAR' || z.type === 'FVG_BEAR') {
        fill = z.type === 'OB_BEAR' ? 'rgba(209,75,89,0.18)' : 'rgba(209,75,89,0.10)';
        stroke = 'rgba(209,75,89,0.55)';
        labelColor = '#FDA4AF';
      } else if (z.type === 'LIQ_HIGH' || z.type === 'LIQ_LOW') {
        fill = 'rgba(212,175,55,0.10)';
        stroke = 'rgba(229,193,88,0.65)';
        labelColor = '#FDE68A';
      }

      ctx.fillStyle = fill;
      ctx.fillRect(x1, y1, x2 - x1, h);
      ctx.strokeStyle = stroke;
      ctx.setLineDash(z.type.startsWith('LIQ') || z.type === 'SR' ? [4, 4] : []);
      ctx.lineWidth = 1;
      ctx.strokeRect(x1, y1, x2 - x1, h);
      ctx.setLineDash([]);

      ctx.font = 'bold 10px "JetBrains Mono", monospace';
      const textWidth = ctx.measureText(z.label).width;
      const lx = Math.min(size.width - padRight - textWidth - 10, Math.max(padLeft + 4, x2 - textWidth - 8));
      const ly = Math.max(22, y1 - 3);
      ctx.fillStyle = 'rgba(9, 12, 17, 0.88)';
      ctx.fillRect(lx - 4, ly - 12, textWidth + 8, 14);
      ctx.fillStyle = labelColor;
      ctx.textAlign = 'left';
      ctx.textBaseline = 'bottom';
      ctx.fillText(z.label, lx, ly);
    });

    // User drawn S&R lines
    drawnLines.forEach((line) => {
      const y = yForPrice(line.price);
      ctx.strokeStyle = line.color;
      ctx.lineWidth = 1.6;
      ctx.setLineDash([6, 4]);
      ctx.beginPath();
      ctx.moveTo(padLeft, y);
      ctx.lineTo(size.width - padRight, y);
      ctx.stroke();
      ctx.setLineDash([]);

      ctx.fillStyle = line.color;
      ctx.font = '10px "JetBrains Mono", monospace';
      ctx.textAlign = 'left';
      ctx.textBaseline = 'bottom';
      ctx.fillText(`${line.label} (${formatPrice(line.price)})`, padLeft + 6, Math.max(14, y - 3));
    });

    // Candlesticks
    const bodyWidth = Math.max(4, Math.min(14, stepX * 0.62));
    candles.forEach((c, idx) => {
      const cx = xForIndex(idx);
      const isBull = c.close >= c.open;
      const color = isBull ? '#22A06B' : '#D14B59';

      const yHigh = yForPrice(c.high);
      const yLow = yForPrice(c.low);
      const yOpen = yForPrice(c.open);
      const yClose = yForPrice(c.close);

      // Wick
      ctx.strokeStyle = color;
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(cx, yHigh);
      ctx.lineTo(cx, yLow);
      ctx.stroke();

      // Body
      const bodyTop = Math.min(yOpen, yClose);
      const bodyH = Math.max(2, Math.abs(yClose - yOpen));
      ctx.fillStyle = color;
      ctx.fillRect(cx - bodyWidth / 2, bodyTop, bodyWidth, bodyH);

      // Time axis labels (sparse)
      const labelStep = Math.max(1, Math.ceil(candles.length / (size.width < 520 ? 5 : 8)));
      if (idx % labelStep === 0 || idx === candles.length - 1) {
        ctx.fillStyle = '#64748B';
        ctx.font = '10px "JetBrains Mono", monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'top';
        ctx.fillText(c.timeLabel, cx, size.height - padBottom + 10);
      }
    });

    // Market structure markers
    if (showStructure) {
      structureMarkers.forEach((m) => {
        if (m.index < 0 || m.index >= candles.length) return;
        const cx = xForIndex(m.index);
        const cy = yForPrice(m.price);
        const isTop = m.position === 'above';
        const markerY = isTop ? cy - 14 : cy + 14;

        ctx.fillStyle = m.label === 'BOS' || m.label === 'CHoCH' ? '#D4AF37' : '#CBD5E1';
        ctx.font = 'bold 10px "JetBrains Mono", monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(m.label, cx, Math.max(12, Math.min(size.height - padBottom - 8, markerY)));
      });
    }

    // Clear honest simulation label inside chart corner
    ctx.fillStyle = 'rgba(212, 175, 55, 0.85)';
    ctx.font = 'bold 10px "JetBrains Mono", monospace';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';
    ctx.fillText(`XAUUSD · DATA ${dataLabel}`, padLeft + 6, 8);

    // Crosshair
    if (crosshair) {
      ctx.strokeStyle = 'rgba(148,163,184,0.35)';
      ctx.lineWidth = 1;
      ctx.setLineDash([3, 3]);
      ctx.beginPath();
      ctx.moveTo(padLeft, crosshair.y);
      ctx.lineTo(size.width - padRight, crosshair.y);
      ctx.moveTo(crosshair.x, padTop);
      ctx.lineTo(crosshair.x, size.height - padBottom);
      ctx.stroke();
      ctx.setLineDash([]);

      // Price badge on axis
      ctx.fillStyle = drawMode ? '#D4AF37' : '#1E293B';
      ctx.fillRect(size.width - padRight + 2, crosshair.y - 9, padRight - 4, 18);
      ctx.fillStyle = drawMode ? '#090C11' : '#F3F4F6';
      ctx.font = 'bold 10px "JetBrains Mono", monospace';
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      ctx.fillText(crosshair.price.toFixed(2), size.width - padRight + 6, crosshair.y);
    }
  }, [
    candles,
    zones,
    structureMarkers,
    drawnLines,
    showSR,
    showOB,
    showFVG,
    showLiquidity,
    showStructure,
    drawMode,
    dataLabel,
    crosshair,
    size,
    minPrice,
    maxPrice,
    priceSpan,
    plotW,
    plotH,
    stepX,
  ]);

  const handlePointerMove = (clientX: number, clientY: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const x = clientX - rect.left;
    const y = clientY - rect.top;
    if (x < padLeft || x > size.width - padRight || y < padTop || y > size.height - padBottom) {
      setCrosshair(null);
      onHoverCandle?.(null);
      return;
    }
    const idx = Math.max(0, Math.min(candles.length - 1, Math.floor((x - padLeft) / stepX)));
    const price = Math.round(priceForY(y) * 100) / 100;
    setCrosshair({ x: xForIndex(idx), y, price, index: idx });
    onHoverCandle?.(candles[idx]);
  };

  const handleCanvasClick = (clientX: number, clientY: number) => {
    if (!drawMode) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const y = clientY - rect.top;
    if (y < padTop || y > size.height - padBottom) return;
    const price = Math.round(priceForY(y) * 100) / 100;
    onAddLine(price);
  };

  return (
    <div ref={containerRef} className="w-full relative select-none">
      <canvas
        ref={canvasRef}
        data-testid="xauusd-chart-canvas"
        style={{ width: size.width, height: size.height }}
        className={`block rounded-xl border border-[#1E2736] ${drawMode ? 'cursor-crosshair' : 'cursor-default'}`}
        onMouseMove={(e) => handlePointerMove(e.clientX, e.clientY)}
        onMouseLeave={() => {
          setCrosshair(null);
          onHoverCandle?.(null);
        }}
        onClick={(e) => handleCanvasClick(e.clientX, e.clientY)}
        aria-label={`Grafik candlestick XAUUSD data ${dataLabel}`}
      />
    </div>
  );
}
