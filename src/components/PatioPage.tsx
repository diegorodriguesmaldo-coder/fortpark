import { useState } from "react";
import { ArrowLeft, MoreVertical, Car, Bike, Image, LogOut, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import type { ParkingSpot } from "@/types/parking";

interface Props {
  spots: ParkingSpot[];
  onBack: () => void;
  onExit: (spotId: number) => void;
  onExitPage?: (spot: ParkingSpot) => void;
}

type SortOption = "entry" | "plate" | "number";
type SearchMode = "plate" | "number";

export default function PatioPage({ spots, onBack, onExit, onExitPage }: Props) {
  const [searchMode, setSearchMode] = useState<SearchMode>("plate");
  const [searchValue, setSearchValue] = useState("");
  const [sortBy, setSortBy] = useState<SortOption>("entry");

  const occupiedSpots = spots.filter((s) => s.status === "occupied" && s.vehicle);

  const filtered = occupiedSpots.filter((s) => {
    if (!searchValue) return true;
    const q = searchValue.toUpperCase();
    if (searchMode === "plate") return s.vehicle!.plate.includes(q);
    return String(s.id).includes(q);
  });

  const sorted = [...filtered].sort((a, b) => {
    if (sortBy === "entry") {
      return (b.vehicle!.entryTime.getTime()) - (a.vehicle!.entryTime.getTime());
    }
    if (sortBy === "plate") return a.vehicle!.plate.localeCompare(b.vehicle!.plate);
    return a.id - b.id;
  });

  const formatDate = (d: Date) => {
    const pad = (n: number) => String(n).padStart(2, "0");
    return `${pad(d.getDate())}/${pad(d.getMonth() + 1)}/${d.getFullYear().toString().slice(2)} - ${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`;
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header */}
      <header className="bg-destructive text-destructive-foreground">
        <div className="flex items-center justify-between px-4 py-3">
          <div className="flex items-center gap-3">
            <Button variant="ghost" size="icon" onClick={onBack} className="text-destructive-foreground hover:bg-destructive/80">
              <ArrowLeft className="h-5 w-5" />
            </Button>
            <h1 className="text-xl font-bold">Pátio</h1>
          </div>
          <Button variant="ghost" size="icon" className="text-destructive-foreground hover:bg-destructive/80">
            <MoreVertical className="h-5 w-5" />
          </Button>
        </div>
      </header>

      {/* Search bar */}
      <div className="border-b border-border px-4 py-3 flex items-center gap-4">
        <RadioGroup
          value={searchMode}
          onValueChange={(v) => setSearchMode(v as SearchMode)}
          className="flex items-center gap-4"
        >
          <div className="flex items-center gap-1.5">
            <RadioGroupItem value="plate" id="search-plate" />
            <Label htmlFor="search-plate" className="text-sm font-medium">Placa</Label>
          </div>
          <div className="flex items-center gap-1.5">
            <RadioGroupItem value="number" id="search-number" />
            <Label htmlFor="search-number" className="text-sm font-medium">Nº</Label>
          </div>
        </RadioGroup>
        <Input
          placeholder={searchMode === "plate" ? "Buscar por placa..." : "Buscar por nº..."}
          value={searchValue}
          onChange={(e) => setSearchValue(e.target.value)}
          className="flex-1 h-9"
        />
      </div>

      {/* Sort */}
      <div className="border-b border-border px-4 py-2 flex items-center gap-2">
        <span className="text-sm font-semibold text-foreground">Ordenar por:</span>
        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value as SortOption)}
          className="text-sm bg-transparent border-none outline-none text-foreground cursor-pointer"
        >
          <option value="entry">Data/Hora de entrada</option>
          <option value="plate">Placa</option>
          <option value="number">Número da vaga</option>
        </select>
      </div>

      {/* Vehicle list */}
      <div className="flex-1 overflow-y-auto">
        {sorted.length === 0 ? (
          <div className="flex items-center justify-center py-16 text-muted-foreground text-sm">
            Nenhum veículo no pátio
          </div>
        ) : (
          sorted.map((spot) => {
            const v = spot.vehicle!;
            const vehicleColor = v.color ? 
              ({ "Vermelho": "#e53935", "Preto": "#212121", "Branco": "#fafafa", "Prata": "#9e9e9e", "Azul": "#1e88e5", "Cinza": "#757575", "Verde": "#43a047", "Amarelo": "#fdd835", "Marrom": "#6d4c41", "Bege": "#d7ccc8" } as Record<string, string>)[v.color] || "#212121"
              : "#212121";
            const isMoto = v.category === "moto";
            const VehicleIcon = isMoto ? Bike : Car;
            return (
              <div key={spot.id} className="border-b border-border">
                <div className="flex items-start gap-3 px-4 py-3">
                  {/* Thumbnail with vehicle color */}
                  <div
                    className="w-20 h-16 rounded flex items-center justify-center shrink-0 border border-border"
                    style={{ backgroundColor: vehicleColor + "22" }}
                  >
                    <VehicleIcon className="h-8 w-8" style={{ color: vehicleColor }} />
                  </div>

                  {/* Info */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-lg font-bold text-foreground">{v.plate}</span>
                      <VehicleIcon className="h-5 w-5" style={{ color: vehicleColor }} />
                    </div>
                    <p className="text-sm font-medium text-foreground">{v.model}</p>
                    <p className="text-sm text-muted-foreground">{spot.label}</p>
                  </div>

                  {/* Actions */}
                  <div className="flex flex-col items-end gap-1 shrink-0">
                    <div className="flex items-center gap-1">
                      <div
                        className="w-6 h-6 rounded border border-border"
                        style={{ backgroundColor: vehicleColor }}
                      />
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8 text-destructive"
                        onClick={() => onExitPage?.(spot)}
                      >
                        <LogOut className="h-4 w-4" />
                      </Button>
                    </div>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-8 w-8 text-muted-foreground"
                      onClick={() => onExit(spot.id)}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
                <p className="px-4 pb-2 text-xs text-muted-foreground">
                  {formatDate(v.entryTime)}
                </p>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
