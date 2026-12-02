import { useEffect, useState } from 'react';
import SpeechRecognition, { useSpeechRecognition } from 'react-speech-recognition';
import Tesseract from 'tesseract.js';

export const useVoicePlate = () => {
  const [plate, setPlate] = useState<string>('');
  const [isListening, setIsListening] = useState(false);
  const [isProcessingImage, setIsProcessingImage] = useState(false);
  
  const {
    transcript,
    listening,
    resetTranscript,
    browserSupportsSpeechRecognition
  } = useSpeechRecognition();

  // Extrair padrão de placa do texto falado (ex: ABC-1234 ou ABC1D23)
  useEffect(() => {
    if (transcript) {
      const plateRegex = /[A-Z]{3}[- ]?[0-9][A-Z0-9][0-9]{2}/i;
      const match = transcript.toUpperCase().match(plateRegex);
      if (match) {
        setPlate(match[0].replace(/[- ]/g, ''));
      }
    }
  }, [transcript]);

  const startListening = () => {
    if (!browserSupportsSpeechRecognition) {
      alert('Navegador não suporta reconhecimento de voz.');
      return;
    }
    resetTranscript();
    SpeechRecognition.startListening({ language: 'pt-BR', continuous: false });
    setIsListening(true);
  };

  const stopListening = () => {
    SpeechRecognition.stopListening();
    setIsListening(false);
  };

  const recognizePlateFromImage = async (imageFile: File) => {
    setIsProcessingImage(true);
    try {
      const { data: { text } } = await Tesseract.recognize(
        imageFile,
        'por',
        { logger: m => console.log(m) }
      );
      
      const plateRegex = /[A-Z]{3}[- ]?[0-9][A-Z0-9][0-9]{2}/i;
      const match = text.toUpperCase().match(plateRegex);
      
      if (match) {
        setPlate(match[0].replace(/[- ]/g, ''));
      } else {
        alert('Placa não identificada na imagem.');
      }
    } catch (error) {
      console.error('Erro no OCR:', error);
      alert('Falha ao processar imagem.');
    } finally {
      setIsProcessingImage(false);
    }
  };

  return {
    plate,
    isListening,
    isProcessingImage,
    startListening,
    stopListening,
    recognizePlateFromImage,
    browserSupportsSpeechRecognition
  };
};
