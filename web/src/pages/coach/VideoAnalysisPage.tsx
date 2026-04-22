import { useRef, useState } from "react";
import { Card } from "../../components/ui/Card";
import { Button } from "../../components/ui/Button";
import { saveVideoAnalysis, uploadAnalysisVideo } from "../../services/academyService";

export function VideoAnalysisPage() {
  const [videoUrl, setVideoUrl] = useState("");
  const [overlay, setOverlay] = useState<{ x1: number; y1: number; x2: number; y2: number }[]>([]);
  const [notes, setNotes] = useState("");
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const handleUpload = async (file?: File) => {
    if (!file) return;
    const url = await uploadAnalysisVideo(file, "general");
    setVideoUrl(url);
  };

  const persistAnalysis = async () => {
    if (!videoUrl) return;
    await saveVideoAnalysis({
      playerId: "general",
      videoUrl,
      overlays: overlay,
      notes
    });
    alert("Analysis saved");
  };

  const drawGuideLine = () => {
    setOverlay((prev) => [...prev, { x1: 10, y1: 20, x2: 200, y2: 140 }]);
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.strokeStyle = "#22C55E";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(10, 20);
    ctx.lineTo(200, 140);
    ctx.stroke();
  };

  return (
    <div className="space-y-4">
      <Card title="Upload Video">
        <input type="file" accept="video/*" onChange={(e) => handleUpload(e.target.files?.[0])} />
      </Card>
      {videoUrl ? (
        <Card title="Video Analysis">
          <video className="w-full rounded-lg" controls src={videoUrl} />
          <div className="mt-3 space-y-2">
            <canvas ref={canvasRef} width={500} height={200} className="w-full rounded border border-slate-700 bg-slate-950" />
            <Button onClick={drawGuideLine}>Add Line Overlay</Button>
            <textarea
              className="w-full rounded border border-slate-700 bg-slate-950 p-2 text-sm"
              placeholder="Coach notes..."
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
            />
            <Button onClick={persistAnalysis}>Save Analysis</Button>
            <p className="text-sm text-slate-400">Saved overlays: {overlay.length}</p>
          </div>
        </Card>
      ) : null}
    </div>
  );
}
