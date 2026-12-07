// Rank change under the chart position: green when up or new, red when down, grey when flat.
export default function RankMove({ move, className }: { move: string; className: string }) {
  const color = move.startsWith("▲") || move === "New" ? "#059669" : move.startsWith("▼") ? "#E85C40" : "#A3A3A3";
  return (
    <span className={className} style={{ color }}>
      {move}
    </span>
  );
}
