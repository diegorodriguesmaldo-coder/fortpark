import { useState, useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';

export const useSuperAdmin = () => {
 const [tenants, setTenants] = useState<any[]>([]);
 const [loading, setLoading] = useState(true);

 useEffect(() => {
 const fetchTenants = async () => {
 setLoading(true);
 try {
 const { data, error } = await supabase
 .from('tenants')
 .select('*')
 .order('created_at', { ascending: false });
 
 if (error) throw error;
 setTenants(data || []);
 } catch (error) {
 console.error('Erro ao buscar tenants:', error);
 } finally {
 setLoading(false);
 }
 };

 fetchTenants();
 }, []);

 return { tenants, loading };
};
