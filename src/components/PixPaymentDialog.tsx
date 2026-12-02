import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";

interface PixPaymentDialogProps {
 open: boolean;
 onOpenChange: (open: boolean) => void;
 amount: number;
 pixKey: string;
 onConfirm: () => void;
}

export default function PixPaymentDialog({ open, onOpenChange, amount, pixKey, onConfirm }: PixPaymentDialogProps) {
 return (
 <Dialog open={open} onOpenChange={onOpenChange}>
 <DialogContent className="sm:max-w-md">
 <DialogHeader>
 <DialogTitle>Pagamento via Pix</DialogTitle>
 </DialogHeader>
 <div className="flex flex-col items-center space-y-4 py-4">
 <div className="bg-white p-4 rounded-lg border flex flex-col items-center">
 <div className="w-48 h-48 bg-gray-100 flex items-center justify-center text-center text-xs p-2 mb-2">
 QR Code Pix<br/>Valor: R$ {amount.toFixed(2)}<br/>Chave: {pixKey}
 </div>
 </div>
 <p className="text-sm text-muted-foreground text-center">
 Escaneie o QR Code com seu aplicativo bancário.
 </p>
 <Button onClick={onConfirm} className="w-full">
 Confirmar Pagamento
 </Button>
 </div>
 </DialogContent>
 </Dialog>
 );
}
