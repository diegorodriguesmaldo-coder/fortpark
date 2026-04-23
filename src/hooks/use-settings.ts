import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";

export interface Settings {
  id: string;
  parking_name: string;
  logo_url: string | null;
  pix_key: string | null;
  pix_key_type: string | null;
}

export function useSettings() {
  const queryClient = useQueryClient();

  const { data: settings, isLoading } = useQuery({
    queryKey: ["settings"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("settings")
        .select("*")
        .single();

      if (error) {
        console.error("Error fetching settings:", error);
        return {
          parking_name: "Meu Estacionamento",
          logo_url: null,
          pix_key: null,
          pix_key_type: null,
        } as Settings;
      }
      return data as Settings;
    },
  });

  const updateSettings = useMutation({
    mutationFn: async (newSettings: Partial<Settings>) => {
      const { data: currentSettings } = await supabase
        .from("settings")
        .select("id")
        .single();

      if (currentSettings) {
        const { error } = await supabase
          .from("settings")
          .update(newSettings)
          .eq("id", currentSettings.id);
        if (error) throw error;
      } else {
        const { error } = await supabase
          .from("settings")
          .insert([newSettings]);
        if (error) throw error;
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["settings"] });
      toast.success("Configurações atualizadas!");
    },
    onError: (error) => {
      console.error("Error updating settings:", error);
      toast.error("Erro ao atualizar configurações");
    },
  });

  const uploadLogo = useMutation({
    mutationFn: async (file: File) => {
      const fileExt = file.name.split(".").pop();
      const fileName = `logo-${Math.random()}.${fileExt}`;
      const filePath = `${fileName}`;

      const { error: uploadError } = await supabase.storage
        .from("logos")
        .upload(filePath, file);

      if (uploadError) throw uploadError;

      const { data: { publicUrl } } = supabase.storage
        .from("logos")
        .getPublicUrl(filePath);

      await updateSettings.mutateAsync({ logo_url: publicUrl });
      return publicUrl;
    },
    onSuccess: () => {
      toast.success("Logotipo atualizado!");
    },
    onError: (error) => {
      console.error("Error uploading logo:", error);
      toast.error("Erro ao fazer upload do logotipo");
    },
  });

  return {
    settings,
    isLoading,
    updateSettings: updateSettings.mutate,
    uploadLogo: uploadLogo.mutate,
    isUpdating: updateSettings.isPending || uploadLogo.isPending,
  };
}
