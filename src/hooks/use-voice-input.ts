import { useState, useCallback } from "react";
import { toast } from "sonner";

// Regex para placas Mercosul (ABC1D23) e Antiga (ABC1234)
const PLATE_REGEX = /^[A-Z]{3}[0-9][A-Z0-9][0-9]{2}$/;

export function useVoiceInput(onPlateDetected: (plate: string) => void) {
 const [isListening, setIsListening] = useState(false);

 const startListening = useCallback(() => {
 if (!('webkitSpeechRecognition' in window) && !('SpeechRecognition' in window)) {
 toast.error("Reconhecimento de voz não suportado neste navegador.");
 return;
 }

 const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
 const recognition = new SpeechRecognition();
 
 recognition.lang = 'pt-BR';
 recognition.continuous = false;
 recognition.interimResults = false;

 recognition.onstart = () => setIsListening(true);
 recognition.onend = () => setIsListening(false);

 recognition.onresult = (event: any) => {
 const transcript = event.results[0][0].transcript.toUpperCase();
 // Tenta extrair uma placa do texto falado
 const match = transcript.match(/[A-Z]{3}[0-9][A-Z0-9][0-9]{2}/);
 
 if (match) {
 onPlateDetected(match[0]);
 toast.success(`Placa detectada: ${match[0]}`);
 } else {
 toast.error("Não foi possível identificar uma placa válida. Tente novamente.");
 }
 };

 recognition.onerror = (err: any) => {
 console.error(err);
 toast.error("Erro no reconhecimento de voz.");
 setIsListening(false);
 };

 recognition.start();
 }, [onPlateDetected]);

 return { isListening, startListening };
}
