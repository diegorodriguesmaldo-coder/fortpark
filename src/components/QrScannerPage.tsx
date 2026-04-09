import { useEffect, useRef, useState } from "react";
import { ArrowLeft, QrCode } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Html5Qrcode } from "html5-qrcode";

interface Props {
  onBack: () => void;
  onScan: (code: string) => void;
}

export default function QrScannerPage({ onBack, onScan }: Props) {
  const scannerRef = useRef<Html5Qrcode | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [error, setError] = useState<string | null>(null);
  const [scanning, setScanning] = useState(false);

  useEffect(() => {
    const startScanner = async () => {
      try {
        const scanner = new Html5Qrcode("qr-reader");
        scannerRef.current = scanner;

        await scanner.start(
          { facingMode: "environment" },
          {
            fps: 10,
            qrbox: { width: 250, height: 250 },
          },
          (decodedText) => {
            onScan(decodedText);
          },
          () => {}
        );
        setScanning(true);
      } catch (err) {
        console.error("QR Scanner error:", err);
        setError(
          "Não foi possível acessar a câmera. Verifique as permissões do navegador."
        );
      }
    };

    startScanner();

    return () => {
      if (scannerRef.current?.isScanning) {
        scannerRef.current.stop().catch(console.error);
      }
    };
  }, [onScan]);

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header */}
      <header className="bg-destructive text-destructive-foreground">
        <div className="flex items-center justify-between px-4 py-3">
          <div className="flex items-center gap-3">
            <Button
              variant="ghost"
              size="icon"
              onClick={onBack}
              className="text-destructive-foreground hover:bg-destructive/80"
            >
              <ArrowLeft className="h-5 w-5" />
            </Button>
            <h1 className="text-xl font-bold">Leitura QR Code</h1>
          </div>
        </div>
      </header>

      <div className="flex-1 flex flex-col items-center justify-center px-4 py-6 gap-6">
        {error ? (
          <div className="text-center space-y-4">
            <QrCode className="h-16 w-16 text-muted-foreground mx-auto" />
            <p className="text-destructive font-medium">{error}</p>
            <Button variant="outline" onClick={onBack}>
              Voltar
            </Button>
          </div>
        ) : (
          <>
            <p className="text-muted-foreground text-sm text-center">
              Aponte a câmera para o QR Code do ticket do cliente
            </p>

            <div className="w-full max-w-sm aspect-square rounded-xl overflow-hidden border-2 border-destructive/30 bg-black relative">
              <div id="qr-reader" ref={containerRef} className="w-full h-full" />
              {!scanning && (
                <div className="absolute inset-0 flex items-center justify-center bg-black/60">
                  <p className="text-white text-sm animate-pulse">
                    Iniciando câmera...
                  </p>
                </div>
              )}
            </div>

            <p className="text-muted-foreground text-xs text-center">
              O código será lido automaticamente
            </p>
          </>
        )}
      </div>
    </div>
  );
}
