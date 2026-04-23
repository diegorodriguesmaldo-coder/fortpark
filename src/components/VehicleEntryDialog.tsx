import { useState, useEffect, useRef } from "react";
import { useCustomerLookup } from "@/hooks/use-customer-lookup";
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
  onEntry: (spotId: number, plate: string, model: string) => void;
  onExit: (spotId: number) => void;
}

export default function VehicleEntryDialog({ spot, onClose, onEntry, onExit }: Props) {
  const [plate, setPlate] = useState("");
  const [model, setModel] = useState("");
  const [plateSuggestions, setPlateSuggestions] = useState<any[]>([]);
  const [showPlateSuggestions, setShowPlateSuggestions] = useState(false);
  const { searchCustomersByPlate } = useCustomerLookup();
  const searchTimeoutRef = useRef<NodeJS.Timeout>();

  useEffect(() => {
    if (searchTimeoutRef.current) clearTimeout(searchTimeoutRef.current);

    if (plate.length >= 2) {
      searchTimeoutRef.current = setTimeout(async () => {
        const results = await searchCustomersByPlate(plate);
        setPlateSuggestions(results);
        setShowPlateSuggestions(results.length > 0);
      }, 300);
    } else {
      setPlateSuggestions([]);
      setShowPlateSuggestions(false);
    }

    return () => {
      if (searchTimeoutRef.current) clearTimeout(searchTimeoutRef.current);
    };
  }, [plate, searchCustomersByPlate]);


  if (!spot) return null;

  const isOccupied = spot.status === "occupied";

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!plate.trim()) return;
    onEntry(spot.id, plate, model);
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
            <div className="space-y-2 relative">
              <Label htmlFor="plate">Placa</Label>
              <Input
                id="plate"
                placeholder="ABC-1234"
                value={plate}
                onChange={(e) => setPlate(e.target.value.toUpperCase())}
                onBlur={() => {
                  setTimeout(() => setShowPlateSuggestions(false), 200);
                }}
                className="uppercase"
              />
              {showPlateSuggestions && (
                <div className="absolute left-0 top-full mt-1 z-50 bg-card border border-border rounded-md shadow-lg max-h-[150px] overflow-y-auto w-full">
                  {plateSuggestions.map((customer) => (
                    <button
                      key={customer.plate}
                      type="button"
                      onMouseDown={(e) => e.preventDefault()}
                      onClick={() => {
                        setPlate(customer.plate);
                        if (customer.model) setModel(customer.model);
                        setShowPlateSuggestions(false);
                      }}
                      className="flex flex-col w-full px-3 py-2 hover:bg-muted text-sm text-left border-b border-border last:border-0"
                    >
                      <span className="text-foreground font-bold">{customer.plate}</span>
                      <span className="text-muted-foreground text-xs">{customer.model}</span>
                    </button>
                  ))}
                </div>
              )}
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
            <Button type="submit" className="w-full">
              Registrar Entrada
            </Button>
          </form>
        )}
      </DialogContent>
    </Dialog>
  );
}
