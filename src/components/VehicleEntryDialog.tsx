import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import type { ParkingSpot } from "@/types/parking";

interface Props {
  spot: ParkingSpot | null;
  onClose: () => void;
  onEntry: (spotId: number, plate: string, model: string, category: string) => void;
  onExit: (spotId: number) => void;
}

export default function VehicleEntryDialog({ spot, onClose, onEntry, onExit }: Props) {
  const [plate, setPlate] = useState("");
  const [model, setModel] = useState("");

  const [category, setCategory] = useState("pequeno");

  const isOccupied = spot.status === "occupied";

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!plate.trim()) return;
    onEntry(spot.id, plate, model, category);
    setPlate("");
    setModel("");
    onClose();
  };

  const handleExit = () => {
    onExit(spot.id);
    onClose();
  };

  return (
    <Dialog open={!!spot} onOpenChange={onClose}>
      <DialogContent className="bg-card border-border">
        <DialogHeader>
          <DialogTitle>
            Vaga {spot.label} — {isOccupied ? "Ocupada" : "Disponível"}
          </DialogTitle>
          <DialogDescription>
            {isOccupied
              ? `Veículo ${spot.vehicle?.plate} • ${spot.vehicle?.model}`
              : "Registrar entrada de veículo"}
          </DialogDescription>
        </DialogHeader>

        {isOccupied ? (
          <div className="space-y-4">
            <div className="rounded-md bg-muted p-4 text-sm space-y-1">
              <p><span className="text-muted-foreground">Placa:</span> {spot.vehicle?.plate}</p>
              <p><span className="text-muted-foreground">Modelo:</span> {spot.vehicle?.model}</p>
              <p><span className="text-muted-foreground">Entrada:</span> {spot.vehicle?.entryTime.toLocaleTimeString("pt-BR")}</p>
            </div>
            <Button onClick={handleExit} variant="destructive" className="w-full">
              Registrar Saída
            </Button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="plate">Placa</Label>
              <Input
                id="plate"
                placeholder="ABC-1234"
                value={plate}
                onChange={(e) => setPlate(e.target.value)}
                className="uppercase"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="model">Modelo</Label>
              <Input
                id="model"
                placeholder="Ex: Fiat Uno"
                value={model}
                onChange={(e) => setModel(e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label>Categoria</Label>
              <div className="flex gap-4">
                <button
                  type="button"
                  onClick={() => setCategory("pequeno")}
                  className={`flex-1 py-2 px-3 rounded-md border ${category === "pequeno" ? "bg-primary text-primary-foreground border-primary" : "bg-background border-border"}`}
                >
                  Pequeno
                </button>
                <button
                  type="button"
                  onClick={() => setCategory("moto")}
                  className={`flex-1 py-2 px-3 rounded-md border ${category === "moto" ? "bg-primary text-primary-foreground border-primary" : "bg-background border-border"}`}
                >
                  Moto
                </button>
              </div>
            </div>
          </form>
        )}
      </DialogContent>
    </Dialog>
  );
}
