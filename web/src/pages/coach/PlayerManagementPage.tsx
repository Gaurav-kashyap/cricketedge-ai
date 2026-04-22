import { FormEvent, useEffect, useState } from "react";
import { addPlayer, getPlayers, updatePlayer } from "../../services/academyService";
import { AcademyPlayer } from "../../types";
import { Card } from "../../components/ui/Card";
import { Input } from "../../components/ui/Input";
import { Button } from "../../components/ui/Button";

export function PlayerManagementPage() {
  const [players, setPlayers] = useState<AcademyPlayer[]>([]);
  const [name, setName] = useState("");
  const [age, setAge] = useState(12);
  const [role, setRole] = useState<AcademyPlayer["role"]>("all-rounder");
  const [editingId, setEditingId] = useState<string | null>(null);

  const loadPlayers = async () => setPlayers(await getPlayers());
  useEffect(() => { loadPlayers(); }, []);

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (editingId) {
      await updatePlayer(editingId, { name, age, role });
    } else {
      await addPlayer({ name, age, role });
    }
    setName("");
    setAge(12);
    setRole("all-rounder");
    setEditingId(null);
    await loadPlayers();
  };

  return (
    <div className="space-y-4">
      <Card title={editingId ? "Edit Player" : "Add Player"}>
        <form className="grid gap-2 md:grid-cols-4" onSubmit={onSubmit}>
          <Input value={name} onChange={(e) => setName(e.target.value)} placeholder="Player name" required />
          <Input type="number" value={age} onChange={(e) => setAge(Number(e.target.value))} min={6} max={30} required />
          <select className="rounded-lg border border-slate-700 bg-slate-900 px-3 py-2" value={role} onChange={(e) => setRole(e.target.value as AcademyPlayer["role"])}>
            <option value="batsman">Batsman</option>
            <option value="bowler">Bowler</option>
            <option value="all-rounder">All-rounder</option>
            <option value="wicket-keeper">Wicket-keeper</option>
          </select>
          <Button type="submit">{editingId ? "Update" : "Save"}</Button>
        </form>
      </Card>
      <Card title="Player List">
        <div className="space-y-2">
          {players.map((player) => (
            <div key={player.id} className="flex items-center justify-between rounded-lg border border-slate-800 bg-slate-900 p-3">
              <span>{player.name}</span>
              <div className="flex items-center gap-3">
                <span className="text-sm text-slate-400">{player.role} | Age {player.age}</span>
                <button
                  type="button"
                  className="rounded border border-slate-700 px-2 py-1 text-xs"
                  onClick={() => {
                    setEditingId(player.id);
                    setName(player.name);
                    setAge(player.age);
                    setRole(player.role);
                  }}
                >
                  Edit
                </button>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
